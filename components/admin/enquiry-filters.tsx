import Link from "next/link";

const crmStatusOptions = [
  { value: "", label: "All CRM stages" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "proposal", label: "Proposal sent" },
  { value: "won", label: "Won" },
  { value: "archived", label: "Archived" },
] as const;

export function EnquiryFilters({
  q,
  focus,
  status,
  focusOptions,
}: {
  q: string;
  focus: string;
  status: string;
  focusOptions: readonly string[];
}) {
  return (
    <form className="admin-filters" method="get" role="search">
      <input type="hidden" name="tab" value="crm" />
      <label className="admin-filter-search">
        <span className="sr-only">Search enquiries</span>
        <input
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Search name, email, organisation or message"
          maxLength={100}
        />
      </label>
      <label>
        <span className="sr-only">Filter by focus</span>
        <select name="focus" defaultValue={focus}>
          <option value="">All focus areas</option>
          {focusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter by CRM stage</span>
        <select name="status" defaultValue={status}>
          {crmStatusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="admin-button">
        Apply
      </button>
      {(q || focus || status) && (
        <Link href="/admin?tab=crm" className="admin-link">
          Clear
        </Link>
      )}
    </form>
  );
}
