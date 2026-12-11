import React from "react";


const seatColors = {

    AVAILABLE: {
        label: "Dostupno",
        style: "bg-white text-slate-700 border-slate-400",
        color: "#ffffff",
    },

    HELD: {
        label: "Privremeno zauzeto",
        style: "bg-yellow-400 text-slate-800 border-yellow-500",
        color: "#facc15",
    },

    SOLD: {
        label: "Prodano",
        style: "bg-red-500 text-white border-red-600",
        color: "#ef4444",
    },
};


const SeatMap = ({
    seats = [],
    readOnly = true,
    selectedSeats = [],
    cartSeats = [],
    onSeatClick,
}) => {

    // Grupiranje sjedala prema sektorima i redovima
    const sections = new Map();

    seats.forEach((seat) => {

        const section = seat.section || "";

        const rowLabel = String(seat.rowLabel);

        if (!sections.has(section)) {
            sections.set(section, new Map());
        }

        const rows = sections.get(section);

        if (!rows.has(rowLabel)) {
            rows.set(rowLabel, []);
        }

        rows.get(rowLabel).push(seat);
    });


    const compareLabels = (a, b) =>
        a.localeCompare(b, "hr", {
            numeric: true,
            sensitivity: "base",
        });


    const getSeatConfig = (seat) => {

        if (!readOnly) {

            const inCart = cartSeats.some(
                (item) =>
                    item.performanceSeatId ===
                    seat.performanceSeatId
            );

            if (inCart && seat.status !== "SOLD") {

                return {
                    label: "U košarici",
                    style: "bg-teal-500 text-white border-teal-600",
                };
            }

            const isSelected = selectedSeats.some(
                (item) =>
                    item.performanceSeatId ===
                    seat.performanceSeatId
            );

            if (
                isSelected &&
                seat.status === "AVAILABLE"
            ) {

                return {
                    label: "Odabrano",
                    style: "bg-green-500 text-white border-green-600",
                };
            }
        }

        return seatColors[seat.status] || {
            label: "Nepoznat status",
            style: "bg-gray-300 text-slate-700 border-gray-400",
        };
    };


    const canSelectSeat = (seat) => {

        return (
            !readOnly &&
            seat.status === "AVAILABLE" &&
            !cartSeats.some(
                (item) =>
                    item.performanceSeatId ===
                    seat.performanceSeatId
            )
        );
    };


    if (seats.length === 0) {

        return (
            <p className="text-center text-slate-500 py-8">
                Nema pronađenih sjedala.
            </p>
        );
    }


    return (

        <div className="w-full">


            {/* Pozornica */}

            <div className="max-w-2xl mx-auto mb-10">

                <div className="h-4 rounded-[50%] border-t-[5px] border-gray-500 shadow-sm" />

                <p className="text-center text-xs sm:text-sm tracking-widest text-gray-500 mt-2">

                    POZORNICA

                </p>

            </div>


            {/* Sektori dvorane */}

            <div className="space-y-8">

                {[...sections.entries()]
                    .sort(([a], [b]) => compareLabels(a, b))
                    .map(([section, rows]) => {

                        const maxSeatNumber = Math.max(
                            ...[...rows.values()]
                                .flat()
                                .map(
                                    (seat) =>
                                        Number(seat.seatNumber)
                                )
                        );


                        return (

                            <div key={section}>


                                {section && (

                                    <h3 className="text-center font-semibold text-slate-600 mb-4">

                                        {section}

                                    </h3>

                                )}


                                <div className="overflow-x-auto pb-4">

                                    <div
                                        className="mx-auto space-y-2"
                                        style={{
                                            width: "max-content",
                                        }}
                                    >

                                        {[...rows.entries()]
                                            .sort(([a], [b]) =>
                                                compareLabels(a, b)
                                            )
                                            .map(([rowLabel, rowSeats]) => {

                                                const seatsByNumber =
                                                    new Map(
                                                        rowSeats.map(
                                                            (seat) => [
                                                                Number(
                                                                    seat.seatNumber
                                                                ),
                                                                seat,
                                                            ]
                                                        )
                                                    );


                                                return (

                                                    <div
                                                        key={rowLabel}
                                                        className="grid gap-2 items-center"
                                                        style={{
                                                            gridTemplateColumns:
                                                                `24px repeat(${maxSeatNumber}, 40px) 24px`,
                                                        }}
                                                    >


                                                        <span className="text-center font-bold text-sm text-slate-700">

                                                            {rowLabel}

                                                        </span>


                                                        {Array.from(
                                                            {
                                                                length: maxSeatNumber,
                                                            },
                                                            (_, index) => {

                                                                const seatNumber =
                                                                    index + 1;

                                                                const seat =
                                                                    seatsByNumber.get(
                                                                        seatNumber
                                                                    );


                                                                if (!seat) {

                                                                    return (
                                                                        <div
                                                                            key={seatNumber}
                                                                        />
                                                                    );
                                                                }


                                                                const config =
                                                                    getSeatConfig(seat);


                                                                const seatTitle =
                                                                    `${section ? section + " – " : ""}${rowLabel}${seatNumber} – ${config.label}`;


                                                                const className =
                                                                    `h-10 w-10 rounded-md border text-sm font-semibold flex items-center justify-center ${config.style}`;


                                                                if (readOnly) {

                                                                    return (

                                                                        <div
                                                                            key={seat.performanceSeatId}
                                                                            title={seatTitle}
                                                                            className={className}
                                                                        >

                                                                            {seatNumber}

                                                                        </div>

                                                                    );
                                                                }


                                                                return (

                                                                    <button
                                                                        key={seat.performanceSeatId}
                                                                        type="button"
                                                                        title={seatTitle}
                                                                        disabled={
                                                                            !canSelectSeat(seat)
                                                                        }
                                                                        onClick={() =>
                                                                            onSeatClick?.(seat)
                                                                        }
                                                                        className={`${className} transition-colors disabled:cursor-not-allowed enabled:cursor-pointer`}
                                                                    >

                                                                        {seatNumber}

                                                                    </button>

                                                                );

                                                            }
                                                        )}


                                                        <span className="text-center font-bold text-sm text-slate-700">

                                                            {rowLabel}

                                                        </span>

                                                    </div>
                                                );
                                            })}

                                    </div>

                                </div>

                            </div>
                        );
                    })}

            </div>


            {/* Legenda */}

            <div className="flex flex-wrap justify-center gap-5 mt-6 text-sm text-slate-600">

                <span className="flex items-center gap-2">

                    <span className="w-4 h-4 rounded border border-slate-400 bg-white" />

                    Dostupno

                </span>


                <span className="flex items-center gap-2">

                    <span className="w-4 h-4 rounded bg-yellow-400" />

                    Privremeno zauzeto

                </span>


                <span className="flex items-center gap-2">

                    <span className="w-4 h-4 rounded bg-red-500" />

                    Prodano

                </span>


                {!readOnly && (

                    <>

                        <span className="flex items-center gap-2">

                            <span className="w-4 h-4 rounded bg-green-500" />

                            Odabrano

                        </span>


                        <span className="flex items-center gap-2">

                            <span className="w-4 h-4 rounded bg-teal-500" />

                            U košarici

                        </span>

                    </>
                )}

            </div>

        </div>
    );
};

export default SeatMap;