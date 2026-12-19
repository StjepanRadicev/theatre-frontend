import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { formatOrderCurrency, formatOrderDate } from "../../utils/orderUtils";
import TicketDownloadButton from "./TicketDownloadButton";

const MyOrderDetails = ({ orderId, performances }) => {
    return (
        <div className="space-y-4">
            {performances.map((performance) => (
                <div key={performance.performanceId} className="bg-theatre-bg border border-theatre-border rounded-xl p-4 sm:p-5">
                    {/* Podaci izvedbe */}
                    <h3 className="text-lg font-semibold text-theatre-text">
                        {performance.performanceName}
                    </h3>
                    <div className="space-y-2 mt-3 text-sm text-theatre-muted">
                        <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-blue-400 shrink-0" />
                            {formatOrderDate(performance.performanceDateTime)}
                        </div>
                        <div className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-blue-400 shrink-0" />
                            {performance.hallName}
                        </div>
                    </div>

                    {/* Kupljena sjedala */}
                    <div className="overflow-x-auto mt-5 border border-theatre-border rounded-lg">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="bg-theatre-surface border-b border-theatre-border text-theatre-muted">
                                <tr>
                                    <th className="py-3 px-4 font-medium">Sektor</th>
                                    <th className="py-3 px-4 font-medium">Red</th>
                                    <th className="py-3 px-4 font-medium">Sjedalo</th>
                                    <th className="py-3 px-4 font-medium text-right">Cijena</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-theatre-border">
                                {performance.tickets.map((ticket) => (
                                    <tr key={`${ticket.section ?? ""}-${ticket.rowLabel}-${ticket.seatNumber}`} className="text-slate-300 hover:bg-theatre-surface/50 transition-colors">
                                        <td className="py-3 px-4">
                                            {ticket.section || "—"}
                                        </td>
                                        <td className="py-3 px-4">
                                            {ticket.rowLabel}
                                        </td>
                                        <td className="py-3 px-4">
                                            {ticket.seatNumber}
                                        </td>
                                        <td className="py-3 px-4 text-right font-medium text-theatre-text">
                                            {formatOrderCurrency(ticket.orderedPerformancePrice)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Ukupan iznos izvedbe */}
                    <div className="flex flex-wrap justify-between items-center gap-3 mt-5">
                        <span className="text-sm text-theatre-muted">
                            Broj ulaznica: {performance.tickets.length}
                        </span>
                        <div className="text-right">
                            <p className="text-xs text-theatre-muted mb-1">Ukupno</p>
                            <p className="text-lg font-bold text-theatre-text">
                                {formatOrderCurrency(performance.totalAmount)}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5">
                        <TicketDownloadButton
                            orderId={orderId}
                            performanceId={performance.performanceId}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MyOrderDetails;