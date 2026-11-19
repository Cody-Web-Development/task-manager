// Query string for each filter. The API filters in the database.
export const FILTERS = {
  all: "",
  active: "?completed=false",
  completed: "?completed=true",
};

export default function FilterBar({ value, onChange }) {
  return (
    <div className="filters">
      {Object.keys(FILTERS).map((key) => (
        <button
          key={key}
          className={value === key ? "active" : ""}
          onClick={() => onChange(key)}
        >
          {key}
        </button>
      ))}
    </div>
  );
}
