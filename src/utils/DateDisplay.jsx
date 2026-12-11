import { forwardRef } from "react";

const CustomDateInput = forwardRef(({ value }, ref) => {

    const date = value ? new Date(value) : null;

    if (!date || Number.isNaN(date.getTime())) {
        return (
            <div
                ref={ref}
                className="text-sm text-theatre-muted text-center"
            >
                Nema datuma
            </div>
        );
    }

    const day = date.getDate();

    const month = date.toLocaleString("hr-HR", {
        month: "long",
    });

    const year = date.getFullYear();

    const weekday = date.toLocaleString("hr-HR", {
        weekday: "short",
    });

    const time = date.toLocaleTimeString("hr-HR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <div
            ref={ref}
            className="flex flex-col items-center justify-center
                       gap-2 font-montserrat text-center w-full"
        >

            {/* Dan u tjednu */}

            <span className="text-sm font-semibold uppercase
                             tracking-widest text-blue-400">
                {weekday}
            </span>

            {/* Dan u mjesecu */}

            <span className="text-6xl font-cinema
                             text-theatre-text leading-none">
                {day}
            </span>

            {/* Mjesec */}

            <span className="text-sm font-semibold uppercase
                             tracking-wide text-theatre-muted">
                {month}
            </span>

            {/* Godina */}

            <span className="text-xs text-theatre-muted">
                {year}.
            </span>

            {/* Vrijeme izvedbe */}

            <span className="mt-2 bg-theatre-bg
                             border border-theatre-border
                             rounded-md px-4 py-1.5
                             text-lg font-semibold text-theatre-text">
                {time}
            </span>

        </div>
    );
});

CustomDateInput.displayName = "CustomDateInput";

export default CustomDateInput;