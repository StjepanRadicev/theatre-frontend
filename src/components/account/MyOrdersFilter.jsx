const filters = [
    { value: "ALL", label: "Sve kupnje" },
    { value: "UPCOMING", label: "Nadolazeće" },
    { value: "PAST", label: "Prošle" },
];

const MyOrdersFilter = ({ filter, onFilterChange }) => {
    return (
        <div className="flex flex-wrap gap-2 p-1.5 bg-theatre-surface border border-theatre-border rounded-lg w-fit">
            {filters.map((item) => (
                <button
                    key={item.value}
                    type="button"
                    aria-pressed={filter === item.value}
                    onClick={() => onFilterChange(item.value)}
                    className={`px-5 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                        filter === item.value
                            ? "bg-theatre-primary text-white"
                            : "text-theatre-muted hover:text-theatre-text hover:bg-theatre-hover"
                    }`}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
};

export default MyOrdersFilter;