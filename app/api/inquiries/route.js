import { validateInquiry } from "../../../lib/validation";
import { createInquiry } from "../../../lib/inquiries";

export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = validateInquiry(body);
  if (!result.ok) {
    return Response.json(
      { error: "Please check the highlighted fields.", errors: result.errors },
      { status: 422 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0].trim() || null;
  const userAgent = request.headers.get("user-agent") || null;

  try {
    const created = await createInquiry({ ...result.data, ip, userAgent });
    return Response.json({ ok: true, reference: created.reference }, { status: 201 });
  } catch (error) {
    console.error("createInquiry failed:", error);
    return Response.json(
      { error: "Could not send your message. Please try again shortly." },
      { status: 500 },
    );
  }
}
