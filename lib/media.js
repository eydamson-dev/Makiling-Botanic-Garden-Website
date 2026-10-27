import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

// Uploads live under the app's public directory so they are served by nginx
// (production) or Next (dev). In Coolify this path is backed by a volume so
// files survive redeploys — see AGENTS.md.
export const UPLOADS_ROOT = path.join(process.cwd(), "public", "uploads");

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB
export const MAX_MODEL_BYTES = 15 * 1024 * 1024; // 15 MB

const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const ACCEPTED_TYPES = Object.keys(EXTENSIONS);

// Allowed upload folders under public/uploads. New content types add an entry
// here rather than a new save function.
const UPLOAD_FOLDERS = ["species", "stations", "models"];

// Persists an uploaded image and returns its public path (e.g.
// /uploads/species/ab12….jpg). Throws a user-facing Error on invalid input.
export async function savePhoto(file, folder = "species") {
  const extension = EXTENSIONS[file.type];
  if (!extension) {
    throw new Error("Only JPG, PNG, WEBP, or GIF images are allowed.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("That image is larger than 8 MB.");
  }
  if (!UPLOAD_FOLDERS.includes(folder)) {
    throw new Error("Unknown upload folder.");
  }

  const filename = `${crypto.randomBytes(16).toString("hex")}.${extension}`;
  const dir = path.join(UPLOADS_ROOT, folder);
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, filename),
    Buffer.from(await file.arrayBuffer()),
  );

  return `/uploads/${folder}/${filename}`;
}

// Persists a GLB model. .glb only: the viewer does not support loose .gltf
// sidecar files, and the file signature is checked before writing.
export async function saveModel(file) {
  const name = String(file.name || "").toLowerCase();
  const extension = path.extname(name);
  if (extension !== ".glb") {
    throw new Error("3D models must be .glb files exported from Blender.");
  }
  if (file.size > MAX_MODEL_BYTES) {
    throw new Error("That model is larger than 15 MB.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.subarray(0, 4).toString("ascii") !== "glTF") {
    throw new Error("That file is not a valid binary glTF (.glb) model.");
  }

  const filename = `${crypto.randomBytes(16).toString("hex")}.glb`;
  const dir = path.join(UPLOADS_ROOT, "models");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), bytes);
  return `/uploads/models/${filename}`;
}

// Kept for the existing species upload path.
export function saveSpeciesPhoto(file) {
  return savePhoto(file, "species");
}

// Deletes an upload given its public path. Ignores paths outside /uploads and
// missing files, so a stale reference never breaks a save.
export async function deleteUpload(publicPath) {
  if (typeof publicPath !== "string" || !publicPath.startsWith("/uploads/")) {
    return;
  }
  const absolute = path.join(UPLOADS_ROOT, publicPath.slice("/uploads/".length));
  // Guard against traversal in a tampered value.
  if (!absolute.startsWith(UPLOADS_ROOT + path.sep)) return;
  await unlink(absolute).catch(() => {});
}
