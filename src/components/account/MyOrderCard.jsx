import { useState } from "react";
import {
    FaTicketAlt,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";
import MyOrderDetails from "./MyOrderDetails";
import TicketDownloadButton from "./TicketDownloadButton";
import {
    formatOrderCurrency,
    formatOrderDate,
    groupOrderItemsByPerformance,
    isUpcomingPerformance,
} from "../../utils/orderUtils";

const MyOrderCard = ({ order }) => {
    const [expanded, setExpanded] = useState(false);
    const performances = groupOrderItemsByPerformance(order.orderItems);

    return (
        <article className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm overflow-hidden">
            {/* Zaglavlje kupnje */}
            <div className="flex flex-wrap justify-between items-center gap-3 bg-theatre-bg/40 border-b border-theatre-border p-5">
                <div>
                    <h2 className="font-bold text-theatre-text">
                        Kupnja #{order.orderId}
                    </h2>
                    <p className="text-sm text-theatre-muted mt-1">
                        {formatOrderDate(order.orderDate)}
                    </p>
                </div>
                <span className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-3 py-1 rounded-full">
                    Plaćeno
                </span>
            </div>

            {/* Izvedbe unutar kupnje */}
            <div className="p-5 space-y-5">
                {performances.map((performance) => {
                    const upcoming = isUpcomingPerformance(performance.performanceDateTime);

                    return (
                        <div key={performance.performanceId} className="flex flex-wrap sm:flex-nowrap items-start gap-4">
                            <div className="w-12 h-12 shrink-0 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                                <FaTicketAlt size={22} />
                            </div>
                            <div className="flex-1 min-w-0 space-y-2">
                                <h3 className="text-lg font-semibold text-theatre-text wrap-break-word">
                                    {performance.performanceName}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-theatre-muted">
                                    <FaCalendarAlt size={12} className="text-blue-400 shrink-0" />
                                    {formatOrderDate(performance.performanceDateTime)}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-theatre-muted">
                                    <FaMapMarkerAlt size={12} className="text-blue-400 shrink-0" />
                                    {performance.hallName}
                                </div>
                                <p className="text-sm text-slate-300">
                                    Broj ulaznica: {performance.tickets.length}
                                </p>
                            </div>
                            <span className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${
                                upcoming
                                    ? "bg-blue-500/10 border border-blue-500/20 text-blue-300"
                                    : "bg-slate-700 text-slate-300"
                            }`}>
                                {upcoming ? "Nadolazeća" : "Prošla"}
                            </span>
                        </div>
                    );
                })}

                {/* Ukupan iznos kupnje */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theatre-border pt-5">
                    <div>
                        <p className="text-sm text-theatre-muted">
                            Ukupno plaćeno
                        </p>
                        <p className="text-2xl font-bold text-theatre-text mt-1">
                            {formatOrderCurrency(order.totalAmount)}
                        </p>
                    </div>
                    <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((previous) => !previous)}
                        className="flex items-center gap-2 border border-slate-600 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer"
                    >
                        {expanded ? "Sakrij detalje" : "Detalji kupnje"}
                        {expanded ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                    </button>
                </div>

                {/* Prošireni detalji */}
                {expanded && (
                    <MyOrderDetails
                        orderId={order.orderId}
                        performances={performances}
                    />
                )}

                <TicketDownloadButton
                    orderId={order.orderId}
                    fullWidth={true}
                />
            </div>
        </article>
    );
};

export default MyOrderCard;