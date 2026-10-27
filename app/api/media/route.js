import { getCurrentUser } from "../../../lib/auth";
import { savePhoto, saveModel, ACCEPTED_TYPES } from "../../../lib/media";

export const dynamic = "force-dynamic";

// Admin-only upload. `kind=model` accepts a .glb; everything else is treated as
// an image. The optional `folder` field selects the image destination.
export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid upload." }, { status: 400 });
  }

  const file = form.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ error: "No file was provided." }, { status: 400 });
  }

  const kind = String(form.get("kind") || "image");
  const folder = String(form.get("folder") || "species");

  try {
    if (kind === "model") {
      const path = await saveModel(file);
      return Response.json({ ok: true, path }, { status: 201 });
    }
    const path = await savePhoto(file, folder);
    return Response.json({ ok: true, path }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Upload failed.", accepted: ACCEPTED_TYPES },
      { status: 422 },
    );
  }
}
