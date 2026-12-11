import React, { useState } from "react";

import {
    FaTicketAlt,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

import MyOrderDetails from "./MyOrderDetails";

import {
    formatOrderCurrency,
    formatOrderDate,
    groupOrderItemsByPerformance,
    isUpcomingPerformance,
} from "../../utils/orderUtils";
import TicketDownloadButton from "./TicketDownloadButton";


const MyOrderCard = ({ order }) => {

    const [expanded, setExpanded] = useState(false);


    const performances =
        groupOrderItemsByPerformance(
            order.orderItems
        );


    return (

        <article className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">


            {/* Zaglavlje kupnje */}

            <div className="flex flex-wrap justify-between items-center gap-3 bg-slate-50 border-b border-slate-200 p-5">

                <div>

                    <h2 className="font-bold text-slate-800">

                        Kupnja #{order.orderId}

                    </h2>

                    <p className="text-sm text-slate-500 mt-1">

                        {formatOrderDate(order.orderDate)}

                    </p>

                </div>


                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">

                    Plaćeno

                </span>

            </div>


            {/* Izvedbe unutar kupnje */}

            <div className="p-5 space-y-5">

                {performances.map((performance) => {

                    const upcoming =
                        isUpcomingPerformance(
                            performance.performanceDateTime
                        );

                    return (

                        <div

                            key={performance.performanceId}

                            className="flex flex-wrap sm:flex-nowrap items-start gap-4"

                        >

                            <div className="w-12 h-12 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">

                                <FaTicketAlt size={22} />

                            </div>


                            <div className="flex-1 space-y-2">

                                <h3 className="text-lg font-semibold text-slate-800">

                                    {performance.performanceName}

                                </h3>


                                <div className="flex items-center gap-2 text-sm text-slate-500">

                                    <FaCalendarAlt size={12} />

                                    {formatOrderDate(
                                        performance.performanceDateTime
                                    )}

                                </div>


                                <div className="flex items-center gap-2 text-sm text-slate-500">

                                    <FaMapMarkerAlt size={12} />

                                    {performance.hallName}

                                </div>


                                <p className="text-sm text-slate-600">

                                    Broj ulaznica:{" "}

                                    {performance.tickets.length}

                                </p>

                            </div>


                            <span
                                className={`
                                    text-xs font-medium
                                    px-3 py-1 rounded-full

                                    ${
                                        upcoming

                                            ? "bg-blue-100 text-blue-700"

                                            : "bg-slate-100 text-slate-600"
                                    }
                                `}
                            >

                                {upcoming
                                    ? "Nadolazeća"
                                    : "Prošla"}

                            </span>

                        </div>
                    );
                })}


                {/* Ukupan iznos kupnje */}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">

                    <div>

                        <p className="text-sm text-slate-500">

                            Ukupno plaćeno

                        </p>

                        <p className="text-2xl font-bold text-slate-800">

                            {formatOrderCurrency(
                                order.totalAmount
                            )}

                        </p>

                    </div>


                    <button

                        type="button"

                        aria-expanded={expanded}

                        onClick={() =>
                            setExpanded((previous) => !previous)
                        }

                        className="flex items-center gap-2 border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"

                    >

                        {expanded
                            ? "Sakrij detalje"
                            : "Detalji kupnje"}

                        {expanded
                            ? <FaChevronUp size={12} />
                            : <FaChevronDown size={12} />
                        }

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