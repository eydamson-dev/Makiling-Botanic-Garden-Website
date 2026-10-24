import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import {
  getInquiry,
  STATUSES,
  STATUS_LABELS,
  formatReference,
} from "../../../../lib/inquiries";
import AdminShell from "../../AdminShell";
import InquiryUpdateForm from "../../InquiryUpdateForm";

export const dynamic = "force-dynamic";

const formatDate = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default async function AdminInquiryDetailPage({ params }) {
  const user = await requireUser();
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  let inquiry = null;
  try {
    inquiry = await getInquiry(numericId);
  } catch (error) {
    console.error("getInquiry failed:", error.message);
  }
  if (!inquiry) notFound();

  return (
    <AdminShell user={user} active="inquiries">
      <p className="admin-back">
        <Link className="admin-link" href="/admin/inquiries">
          ← Back to inquiries
        </Link>
      </p>

      <div className="admin-head">
        <h1 className="admin-title">Inquiry {formatReference(inquiry.id)}</h1>
        <span className={`admin-badge admin-badge--${inquiry.status}`}>
          {STATUS_LABELS[inquiry.status] || inquiry.status}
        </span>
      </div>

      <div className="admin-detail">
        <div className="admin-detail__main">
          <dl className="admin-dl">
            <div>
              <dt>Received</dt>
              <dd>{formatDate(inquiry.created_at)}</dd>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{inquiry.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a className="admin-link" href={`mailto:${inquiry.email}`}>
                  {inquiry.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{inquiry.phone || "—"}</dd>
            </div>
            <div>
              <dt>Topic</dt>
              <dd>{inquiry.topic || "—"}</dd>
            </div>
            <div>
              <dt>Data privacy consent</dt>
              <dd>{inquiry.consent ? "Agreed" : "Not recorded"}</dd>
            </div>
          </dl>

          <div className="admin-message">
            <h2 className="admin-subtitle">Message</h2>
            <p className="admin-message__body">{inquiry.message}</p>
          </div>

          <p className="admin-meta">
            IP {inquiry.ip || "unknown"} · {inquiry.user_agent || "unknown agent"}
          </p>
        </div>

        <aside className="admin-detail__side">
          <InquiryUpdateForm
            inquiry={inquiry}
            statusOptions={STATUSES.map((item) => ({
              value: item,
              label: STATUS_LABELS[item],
            }))}
          />

          <div className="admin-panel">
            <h2 className="admin-subtitle">Reply</h2>
            <p className="admin-hint">
              Replying opens your email client. Set the status to “Replied” after
              sending.
            </p>
            <a
              className="admin-btn admin-btn--secondary"
              href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
                `Re: your inquiry to Makiling Botanic Gardens (${formatReference(inquiry.id)})`,
              )}`}
            >
              Email {inquiry.name}
            </a>
          </div>
        </aside>
      </div>
    </AdminShell>
  );
}
