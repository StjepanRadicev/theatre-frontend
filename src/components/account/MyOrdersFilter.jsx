import React from "react";


const filters = [

    {
        value: "ALL",
        label: "Sve kupnje",
    },

    {
        value: "UPCOMING",
        label: "Nadolazeće",
    },

    {
        value: "PAST",
        label: "Prošle",
    },
];


const MyOrdersFilter = ({
    filter,
    onFilterChange,
}) => {

    return (

        <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-lg w-fit">

            {filters.map((item) => (

                <button

                    key={item.value}

                    type="button"

                    aria-pressed={filter === item.value}

                    onClick={() =>
                        onFilterChange(item.value)
                    }

                    className={`
                        px-5 py-2.5 rounded-md
                        text-sm font-medium transition-colors

                        ${
                            filter === item.value

                                ? "bg-white text-slate-900 shadow-sm"

                                : "text-slate-500 hover:text-slate-900"
                        }
                    `}

                >

                    {item.label}

                </button>

            ))}

        </div>
    );
};

export default MyOrdersFilter;