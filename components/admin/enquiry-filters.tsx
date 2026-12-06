export function EnquiryFilters({
  q,
  focus,
  focusOptions,
}: {
  q: string;
  focus: string;
  focusOptions: readonly string[];
}) {
  return (
    <form className="admin-filters" method="get" role="search">
      <label className="admin-filter-search">
        <span className="sr-only">Search enquiries</span>
        <input name="q" type="search" defaultValue={q} placeholder="Search name, email, organisation or message" maxLength={100} />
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
      <button type="submit" className="admin-button">
        Apply
      </button>
      {(q || focus) && (
        <a href="/admin" className="admin-link">
          Clear
        </a>
      )}
    </form>
  );
}
