import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { FaTicketAlt, FaShoppingCart, FaCalendarAlt } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import toast from "react-hot-toast";

import {
    fetchPerformanceSeats,
    toggleSeat,
    clearSelectedSeats,
} from "../../store/reducers/seatReducer";

import { addToCart } from "../../store/actions";
import { formatPrice } from "../../utils/formatPrice";
import Loader from "../shared/Loader";

const seatStyles = {
    AVAILABLE: "bg-slate-200 text-slate-900 hover:bg-blue-300 cursor-pointer",
    SELECTED: "bg-green-500 text-slate-900 cursor-pointer",
    HELD: "bg-yellow-400 text-slate-900 cursor-not-allowed",
    SOLD: "bg-red-500 text-white cursor-not-allowed",
    IN_CART: "bg-teal-500 text-slate-900 cursor-not-allowed",
    UNAVAILABLE: "bg-slate-600 text-slate-300 cursor-not-allowed",
};

const seatLegend = [
    { color: "bg-slate-200", label: "Slobodno" },
    { color: "bg-green-500", label: "Odabrano" },
    { color: "bg-yellow-400", label: "Privremeno zauzeto" },
    { color: "bg-red-500", label: "Prodano" },
    { color: "bg-teal-500", label: "U košarici" },
];

const SeatSelection = ({ performanceId, onClose }) => {
    const dispatch = useDispatch();

    const { performances } = useSelector((state) => state.performances);

    const performance = performances?.find(
        (item) => item.performanceId === performanceId
    );


    const {
        performanceSeats = [],
        selectedSeats = [],
        loading = false,
        error = null,
    } = useSelector((state) => state.seats);

    const cart = useSelector((state) => state.carts.cart || []);

    useEffect(() => {
        dispatch(clearSelectedSeats());
        dispatch(fetchPerformanceSeats(performanceId));

        return () => {
            dispatch(clearSelectedSeats());
        };
    }, [dispatch, performanceId]);

    const cartSeatIds = useMemo(() => {
        return new Set(cart.map((item) => item.performanceSeatId));
    }, [cart]);

    const selectedSeatIds = new Set(
        selectedSeats.map((seat) => seat.performanceSeatId)
    );

    // Odabrana sjedala koja su još uvijek dostupna
    const validSelectedSeats = performanceSeats.filter(
        (seat) =>
            selectedSeatIds.has(seat.performanceSeatId) &&
            seat.status === "AVAILABLE" &&
            !cartSeatIds.has(seat.performanceSeatId)
    );

    const totalPrice = validSelectedSeats.reduce(
        (total, seat) => total + Number(seat.price),
        0
    );

    const getSeatStatus = (seat) => {
        if (seat.status === "SOLD") return "SOLD";

        if (cartSeatIds.has(seat.performanceSeatId)) {
            return "IN_CART";
        }

        if (seat.status === "HELD") return "HELD";

        if (seat.status === "AVAILABLE") {
            return selectedSeatIds.has(seat.performanceSeatId)
                ? "SELECTED"
                : "AVAILABLE";
        }

        return "UNAVAILABLE";
    };

    // Grupiranje sjedala prema sekciji i redu
    const sections = useMemo(() => {
        const grouped = new Map();

        performanceSeats.forEach((seat) => {
            const section = seat.section || "";
            const row = seat.rowLabel;

            if (!grouped.has(section)) {
                grouped.set(section, new Map());
            }

            const rows = grouped.get(section);

            if (!rows.has(row)) {
                rows.set(row, []);
            }

            rows.get(row).push(seat);
        });

        return Array.from(grouped.entries())
            .sort(([a], [b]) =>
                a.localeCompare(b, "hr", { numeric: true })
            )
            .map(([section, rows]) => ({
                section,
                rows: Array.from(rows.entries())
                    .sort(([a], [b]) =>
                        String(a).localeCompare(String(b), "hr", {
                            numeric: true,
                        })
                    )
                    .map(([rowLabel, seats]) => ({
                        rowLabel,
                        seats: [...seats].sort(
                            (a, b) => Number(a.seatNumber) - Number(b.seatNumber)
                        ),
                    })),
            }));
    }, [performanceSeats]);

    const addToCartHandler = () => {
        if (loading || error || !validSelectedSeats.length) return;

        if (!performance) {
            toast.error("Podaci o izvedbi nisu dostupni.");
            return;
        }

        validSelectedSeats.forEach((seat) => {
            dispatch(addToCart({
                id: seat.performanceSeatId,
                performanceSeatId: seat.performanceSeatId,
                performanceId: performanceId,
                rowLabel: seat.rowLabel,
                seatNumber: seat.seatNumber,
                price: seat.price,
                section: `${seat.rowLabel} ${seat.seatNumber}`,
                performanceName: performance.showName,
                hallName: performance.hallName,
                status: seat.status,
                type: "seat",
                image: performance.image,
                time: performance.localDateTime,
            }, 1, toast));
        });

        dispatch(clearSelectedSeats());
    };

    const formattedDate = performance?.localDateTime
        ? new Date(performance.localDateTime).toLocaleString("hr-HR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        })
        : "";

    return (
        <Dialog
            open={true}
            onClose={onClose}
            className="relative z-[60] font-montserrat"
        >
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300 data-closed:opacity-0"
            />

            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
                    <DialogPanel
                        transition
                        className="w-full max-w-5xl bg-theatre-surface text-theatre-text border border-theatre-border rounded-2xl shadow-2xl transition duration-300 data-closed:scale-95 data-closed:opacity-0"
                    >
                        {/* Zaglavlje */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-theatre-border">
                            <div className="flex items-center gap-3 text-blue-400">
                                <FaTicketAlt size={20} />
                                <span className="text-xs font-semibold tracking-widest">
                                    ODABIR SJEDALA
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Zatvori odabir sjedala"
                                className="p-2 rounded-lg text-theatre-muted hover:text-white hover:bg-theatre-hover transition-colors cursor-pointer"
                            >
                                <MdClose size={24} />
                            </button>
                        </div>

                        <div className="p-4 sm:p-8">
                            {/* Informacije o izvedbi */}
                            <div className="text-center mb-8">
                                <DialogTitle as="h2" className="text-2xl sm:text-3xl font-bold">
                                    {performance?.showName || "Odabir sjedala"}
                                </DialogTitle>

                                {formattedDate && (
                                    <div className="flex justify-center items-center gap-2 text-sm text-theatre-muted mt-3">
                                        <FaCalendarAlt className="text-blue-400" />
                                        {formattedDate}
                                    </div>
                                )}

                                <p className="text-sm text-theatre-muted mt-3">
                                    Odaberite željena sjedala za predstavu.
                                </p>
                            </div>

                            {loading ? (
                                <div className="min-h-[250px] flex flex-col items-center justify-center gap-4">
                                    <Loader />
                                    <p className="text-sm text-theatre-muted">
                                        Učitavanje sjedala...
                                    </p>
                                </div>
                            ) : error ? (
                                <div className="min-h-[250px] flex flex-col items-center justify-center gap-4 text-center">
                                    <p className="text-red-400">
                                        Dohvat sjedala nije uspio.
                                    </p>
                                    <p className="text-sm text-theatre-muted">
                                        {error}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => dispatch(fetchPerformanceSeats(performanceId))}
                                        className="bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg px-5 py-2 text-sm"
                                    >
                                        Pokušaj ponovno
                                    </button>
                                </div>
                            ) : !performanceSeats.length ? (
                                <div className="py-16 text-center text-theatre-muted">
                                    Nema pronađenih sjedala.
                                </div>
                            ) : (
                                <>
                                    {/* Pozornica */}
                                    <div className="max-w-2xl mx-auto mb-10">
                                        <div className="h-5 rounded-[50%] border-t-4 border-blue-400 shadow-[0_-8px_25px_rgba(59,130,246,0.25)]" />
                                        <p className="text-center text-xs tracking-[0.3em] text-theatre-muted mt-2">
                                            POZORNICA
                                        </p>
                                    </div>

                                    {/* Raspored dvorane */}
                                    <div className="overflow-x-auto pb-5">
                                        <div className="w-max min-w-full space-y-8">
                                            {sections.map(({ section, rows }) => (
                                                <div key={section} className="space-y-2">
                                                    {section && (
                                                        <h3 className="text-center text-sm font-semibold text-blue-400 mb-4">
                                                            {section}
                                                        </h3>
                                                    )}

                                                    {rows.map(({ rowLabel, seats }) => (
                                                        <div
                                                            key={rowLabel}
                                                            className="flex items-center justify-center gap-1.5 sm:gap-2"
                                                        >
                                                            <span className="w-7 text-center text-xs font-semibold text-theatre-muted">
                                                                {rowLabel}
                                                            </span>

                                                            {seats.map((seat) => {
                                                                const status = getSeatStatus(seat);
                                                                const selectable =
                                                                    status === "AVAILABLE" ||
                                                                    status === "SELECTED";

                                                                return (
                                                                    <button
                                                                        key={seat.performanceSeatId}
                                                                        type="button"
                                                                        disabled={!selectable}
                                                                        aria-pressed={status === "SELECTED"}
                                                                        aria-label={`Sjedalo ${rowLabel}${seat.seatNumber}`}
                                                                        title={`${rowLabel}${seat.seatNumber} · ${formatPrice(Number(seat.price).toFixed(2))}`}
                                                                        onClick={() => dispatch(toggleSeat(seat))}
                                                                        className={`w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-md text-xs sm:text-sm font-semibold transition-colors ${seatStyles[status]}`}
                                                                    >
                                                                        {seat.seatNumber}
                                                                    </button>
                                                                );
                                                            })}

                                                            <span className="w-7 text-center text-xs font-semibold text-theatre-muted">
                                                                {rowLabel}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Legenda */}
                                    <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 mt-4">
                                        {seatLegend.map(({ color, label }) => (
                                            <div key={label} className="flex items-center gap-2 text-xs text-theatre-muted">
                                                <span className={`w-4 h-4 rounded ${color}`} />
                                                {label}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Pregled odabira */}
                            <div className="mt-8 bg-theatre-bg border border-theatre-border rounded-xl p-5">
                                <div className="flex flex-wrap items-start justify-between gap-5">
                                    <div className="flex-1">
                                        <p className="text-sm text-theatre-muted mb-3">
                                            Odabrana sjedala ({validSelectedSeats.length})
                                        </p>

                                        {validSelectedSeats.length ? (
                                            <div className="flex flex-wrap gap-2">
                                                {validSelectedSeats.map((seat) => (
                                                    <span
                                                        key={seat.performanceSeatId}
                                                        className="bg-theatre-surface border border-theatre-border rounded-md px-3 py-1.5 text-sm font-semibold"
                                                    >
                                                        {seat.section ? `${seat.section} · ` : ""}
                                                        {seat.rowLabel}{seat.seatNumber}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-theatre-muted">
                                                Niste odabrali nijedno sjedalo.
                                            </p>
                                        )}
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm text-theatre-muted">
                                            Ukupno
                                        </p>
                                        <p className="text-2xl sm:text-3xl font-bold mt-1">
                                            {formatPrice(totalPrice.toFixed(2))}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={addToCartHandler}
                                    disabled={loading || !!error || !validSelectedSeats.length}
                                    className="w-full mt-6 flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white py-3.5 px-6 rounded-lg font-semibold text-sm transition-colors disabled:bg-theatre-hover disabled:text-theatre-muted disabled:cursor-not-allowed cursor-pointer"
                                >
                                    <FaShoppingCart size={18} />
                                    Dodaj u košaricu
                                </button>
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default SeatSelection;