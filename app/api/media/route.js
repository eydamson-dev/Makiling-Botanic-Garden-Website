import { getCurrentUser } from "../../../lib/auth";
import { saveSpeciesPhoto, ACCEPTED_TYPES } from "../../../lib/media";

export const dynamic = "force-dynamic";

// Admin-only image upload. Returns { path } for the species form to store.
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

  try {
    const path = await saveSpeciesPhoto(file);
    return Response.json({ ok: true, path }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Upload failed.", accepted: ACCEPTED_TYPES },
      { status: 422 },
    );
  }
}
