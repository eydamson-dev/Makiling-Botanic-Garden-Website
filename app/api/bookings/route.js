import { validateBooking } from "../../../lib/validation";
import { createBooking } from "../../../lib/bookings";

export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = validateBooking(body);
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
    const created = await createBooking({ ...result.data, ip, userAgent });
    if (!created.ok) {
      return Response.json(
        { error: "Please check the highlighted fields.", errors: created.errors },
        { status: 422 },
      );
    }
    return Response.json(
      { ok: true, reference: created.reference, emailed: created.emailed },
      { status: 201 },
    );
  } catch (error) {
    console.error("createBooking failed:", error);
    return Response.json(
      { error: "Could not send your booking. Please try again shortly." },
      { status: 500 },
    );
  }
}
