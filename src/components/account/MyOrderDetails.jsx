import React from "react";

import {
    FaCalendarAlt,
    FaMapMarkerAlt,
} from "react-icons/fa";

import {
    formatOrderCurrency,
    formatOrderDate,
} from "../../utils/orderUtils";
import TicketDownloadButton from "./TicketDownloadButton";


const MyOrderDetails = ({
    orderId,
    performances,
}) => {

    return (

        <div className="space-y-4">

            {performances.map((performance) => (

                <div

                    key={performance.performanceId}

                    className="bg-slate-50 border border-slate-200 rounded-lg p-4 sm:p-5"

                >

                    {/* Podaci izvedbe */}

                    <h3 className="text-lg font-semibold text-slate-800">

                        {performance.performanceName}

                    </h3>


                    <div className="space-y-2 mt-3 text-sm text-slate-600">

                        <div className="flex items-center gap-2">

                            <FaCalendarAlt />

                            {formatOrderDate(
                                performance.performanceDateTime
                            )}

                        </div>


                        <div className="flex items-center gap-2">

                            <FaMapMarkerAlt />

                            {performance.hallName}

                        </div>

                    </div>


                    {/* Kupljena sjedala */}

                    <div className="overflow-x-auto mt-5">

                        <table className="w-full text-sm text-left">

                            <thead className="border-b border-slate-200 text-slate-500">

                                <tr>

                                    <th className="py-3 px-2">
                                        Sektor
                                    </th>

                                    <th className="py-3 px-2">
                                        Red
                                    </th>

                                    <th className="py-3 px-2">
                                        Sjedalo
                                    </th>

                                    <th className="py-3 px-2 text-right">
                                        Cijena
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {performance.tickets.map(
                                    (ticket) => (

                                        <tr

                                            key={`${ticket.section ?? ""}-${ticket.rowLabel}-${ticket.seatNumber}`}

                                            className="border-b border-slate-200 text-slate-700"

                                        >

                                            <td className="py-3 px-2">

                                                {ticket.section || "—"}

                                            </td>

                                            <td className="py-3 px-2">

                                                {ticket.rowLabel}

                                            </td>

                                            <td className="py-3 px-2">

                                                {ticket.seatNumber}

                                            </td>

                                            <td className="py-3 px-2 text-right">

                                                {formatOrderCurrency(
                                                    ticket.orderedPerformancePrice
                                                )}

                                            </td>

                                        </tr>
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* Ukupan iznos izvedbe */}

                    <div className="flex flex-wrap justify-between items-center gap-3 mt-4">

                        <span className="text-sm text-slate-500">

                            Broj ulaznica:{" "}

                            {performance.tickets.length}

                        </span>


                        <div className="font-bold text-slate-800">

                            {formatOrderCurrency(
                                performance.totalAmount
                            )}

                        </div>

                    </div>

                    <div className="mt-4">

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