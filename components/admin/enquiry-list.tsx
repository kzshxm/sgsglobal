import type { InferSelectModel } from "drizzle-orm";
import type { enquiries } from "../../lib/db/schema";

type Enquiry = InferSelectModel<typeof enquiries>;

const dateFormat = new Intl.DateTimeFormat("en-KE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Nairobi",
});

export function EnquiryList({ rows }: { rows: Enquiry[] }) {
  if (rows.length === 0) return null;

  return (
    <ol className="admin-list">
      {rows.map((row) => {
        const subject = encodeURIComponent("Re: your enquiry to Shisanya Global Solutions");
        return (
          <li key={row.id} className="admin-item">
            <details>
              <summary>
                <span className="admin-item-who">
                  <strong>{row.name}</strong>
                  <span className="admin-muted">{row.organisation || "No organisation given"}</span>
                </span>
                <span className="admin-tag">{row.focus}</span>
                <time className="admin-item-time" dateTime={row.receivedAt.toISOString()}>
                  {dateFormat.format(row.receivedAt)}
                </time>
              </summary>
              <div className="admin-item-body">
                <p className="admin-message">{row.message}</p>
                <div className="admin-item-actions">
                  <a className="admin-button" href={`mailto:${encodeURIComponent(row.email)}?subject=${subject}`}>
                    Reply to {row.email}
                  </a>
                </div>
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
