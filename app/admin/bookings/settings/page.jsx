import Link from "next/link";
import { requireUser } from "../../../../lib/auth";
import {
  listBookingTypesAdmin,
  listTimeSlotsAdmin,
  listBlockedDatesAdmin,
  getClosedWeekdays,
} from "../../../../lib/bookings";
import AdminShell from "../../AdminShell";
import BookingTypeRow from "../../BookingTypeRow";
import BookingTypeAddForm from "../../BookingTypeAddForm";
import TimeSlotRow from "../../TimeSlotRow";
import TimeSlotAddForm from "../../TimeSlotAddForm";
import BlockedDateManager from "../../BlockedDateManager";
import ClosedWeekdaysForm from "../../ClosedWeekdaysForm";

export const dynamic = "force-dynamic";

export default async function BookingSettingsPage() {
  const user = await requireUser();

  let types = [];
  let slots = [];
  let blockedDates = [];
  let closedWeekdays = [];
  let dbError = false;
  try {
    [types, slots, blockedDates, closedWeekdays] = await Promise.all([
      listBookingTypesAdmin(),
      listTimeSlotsAdmin(),
      listBlockedDatesAdmin(),
      getClosedWeekdays(),
    ]);
  } catch (error) {
    console.error("booking settings failed:", error.message);
    dbError = true;
  }

  return (
    <AdminShell user={user} active="bookings">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/bookings">
          ← Back to bookings
        </Link>
      </p>

      <div className="admin-head">
        <h1 className="admin-title">Booking settings</h1>
      </div>

      {dbError ? (
        <p className="admin-alert admin-alert--error">
          Could not reach the database. Check the DATABASE_URL setting.
        </p>
      ) : null}

      <p className="admin-hint">
        What visitors can choose on the public Book Your Visit page. Changes appear
        immediately, with no redeploy.
      </p>

      <h2 className="admin-subtitle">Visit types</h2>
      {types.length === 0 ? (
        <p className="admin-empty">No visit types yet.</p>
      ) : (
        <ul className="admin-faqs">
          {types.map((type, index) => (
            <BookingTypeRow
              key={type.id}
              type={type}
              index={index}
              count={types.length}
            />
          ))}
        </ul>
      )}
      <BookingTypeAddForm />

      <h2 className="admin-subtitle">Time slots</h2>
      {slots.length === 0 ? (
        <p className="admin-empty">No time slots yet.</p>
      ) : (
        <ul className="admin-faqs">
          {slots.map((slot, index) => (
            <TimeSlotRow
              key={slot.id}
              slot={slot}
              index={index}
              count={slots.length}
            />
          ))}
        </ul>
      )}
      <TimeSlotAddForm />

      <h2 className="admin-subtitle">Closed weekdays</h2>
      <ClosedWeekdaysForm closedWeekdays={closedWeekdays} />

      <h2 className="admin-subtitle">Blocked dates</h2>
      <BlockedDateManager blockedDates={blockedDates} />
    </AdminShell>
  );
}
