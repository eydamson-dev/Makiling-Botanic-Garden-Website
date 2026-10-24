import { getCurrentUser } from "../../../lib/auth";
import { savePhoto, ACCEPTED_TYPES } from "../../../lib/media";

export const dynamic = "force-dynamic";

// Admin-only image upload. Returns { path } for a form to store. The optional
// `folder` field selects the destination (currently only `species`); it
// defaults to `species` so existing callers are unaffected.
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
    return Response.json({ error: "No image was provided." }, { status: 400 });
  }

  const folder = String(form.get("folder") || "species");

  try {
    const path = await savePhoto(file, folder);
    return Response.json({ ok: true, path }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Upload failed.", accepted: ACCEPTED_TYPES },
      { status: 422 },
    );
  }
}
