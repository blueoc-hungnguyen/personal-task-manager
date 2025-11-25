export default function FilterControls({ filter, setFilter }) {
  const filters = ["all", "active", "completed", "overdue", "priority"];
  
  return (
    <div className="filter-controls my-4">
      <div className="d-flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            className={`btn filter-btn ${
              filter === f 
                ? "btn-primary active-filter" 
                : "btn-outline-primary"
            }`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
