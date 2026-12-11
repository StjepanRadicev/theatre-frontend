import React from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@mui/material";

import {
    FaShoppingBag,
    FaCalendarAlt,
    FaTheaterMasks,
} from "react-icons/fa";

const formatCurrency = (value) => {
    return value == null
        ? "—"
        : Number(value).toLocaleString("hr-HR", {
            style: "currency",
            currency: "EUR",
        });
};

const formatDateTime = (value) => {
    return value
        ? new Date(value).toLocaleString("hr-HR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
        : "—";
};

const OrderDetailsDialog = ({
    open,
    setOpen,
    order,
}) => {

    const orderItems = order?.orderItems || [];

    // Grupiranje ulaznica prema konkretnoj izvedbi
    const groupedPerformances = Array.from(
        orderItems.reduce((groups, item) => {

            if (!groups.has(item.performanceId)) {

                groups.set(item.performanceId, {
                    performanceId: item.performanceId,
                    performanceName: item.performanceName,
                    hallName: item.hallName,
                    performanceDateTime: item.performanceDateTime,
                    tickets: [],
                    totalAmount: 0,
                });
            }

            const performance = groups.get(item.performanceId);

            performance.tickets.push(item);

            performance.totalAmount +=
                Number(item.orderedPerformancePrice);

            return groups;

        }, new Map()).values()
    );

    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>
                <div className="flex items-center gap-3">

                    <FaShoppingBag className="text-blue-600" />

                    <span className="font-semibold">
                        Detalji kupnje #{order?.id}
                    </span>

                </div>
            </DialogTitle>

            <DialogContent dividers>

                <div className="flex flex-col gap-5">

                    {/* Osnovni podaci o kupnji */}
                    <div className="bg-slate-50 border border-slate-200 rounded-md p-4">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <div>
                                <p className="text-xs text-slate-500">
                                    Korisničko ime
                                </p>

                                <p className="font-medium text-slate-800">
                                    {order?.userName || "—"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    E-mail adresa
                                </p>

                                <p className="font-medium text-slate-800 break-all">
                                    {order?.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    Datum kupnje
                                </p>

                                <p className="font-medium text-slate-800">
                                    {formatDateTime(order?.orderDate)}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    Ukupan broj ulaznica
                                </p>

                                <p className="font-medium text-slate-800">
                                    {orderItems.length}
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Kupljene ulaznice */}
                    <h3 className="text-lg font-semibold text-slate-800">
                        Kupljene ulaznice
                    </h3>

                    {groupedPerformances.map((performance) => (

                        <div
                            key={performance.performanceId}
                            className="border border-slate-200 rounded-lg overflow-hidden"
                        >

                            {/* Podaci o izvedbi */}
                            <div className="bg-slate-50 p-4 border-b border-slate-200">

                                <h4 className="text-lg font-semibold text-slate-800 mb-3">
                                    {performance.performanceName}
                                </h4>

                                <div className="flex flex-wrap gap-4 text-sm text-slate-600">

                                    <div className="flex items-center gap-2">
                                        <FaTheaterMasks />

                                        {performance.hallName}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt />

                                        {formatDateTime(
                                            performance.performanceDateTime
                                        )}
                                    </div>

                                </div>

                            </div>

                            {/* Sjedala */}
                            <div className="overflow-x-auto">

                                <Table size="small">

                                    <TableHead>
                                        <TableRow>

                                            <TableCell align="center">
                                                Dio dvorane
                                            </TableCell>

                                            <TableCell align="center">
                                                Red
                                            </TableCell>

                                            <TableCell align="center">
                                                Sjedalo
                                            </TableCell>

                                            <TableCell align="right">
                                                Cijena
                                            </TableCell>

                                        </TableRow>
                                    </TableHead>

                                    <TableBody>

                                        {performance.tickets.map((ticket, index) => (

                                            <TableRow
                                                key={index}
                                            >

                                                <TableCell align="center">
                                                    {ticket.section || "—"}
                                                </TableCell>

                                                <TableCell align="center">
                                                    {ticket.rowLabel}
                                                </TableCell>

                                                <TableCell align="center">
                                                    {ticket.seatNumber}
                                                </TableCell>

                                                <TableCell align="right">
                                                    {formatCurrency(
                                                        ticket.orderedPerformancePrice
                                                    )}
                                                </TableCell>

                                            </TableRow>

                                        ))}

                                    </TableBody>

                                </Table>

                            </div>

                            {/* Međuzbroj izvedbe */}
                            <div className="flex flex-wrap justify-between items-center gap-2 bg-slate-50 p-4 border-t border-slate-200">

                                <span className="text-sm text-slate-600">
                                    Broj ulaznica: {performance.tickets.length}
                                </span>

                                <span className="font-semibold text-slate-800">
                                    Ukupno: {formatCurrency(
                                        performance.totalAmount
                                    )}
                                </span>

                            </div>

                        </div>

                    ))}

                    {/* Ukupan iznos narudžbe */}
                    <div className="flex items-center justify-between border-t border-slate-300 pt-4">

                        <span className="text-lg font-semibold text-slate-800">
                            Ukupno plaćeno
                        </span>

                        <span className="text-2xl font-bold text-slate-800">
                            {formatCurrency(order?.totalAmount)}
                        </span>

                    </div>

                </div>

            </DialogContent>

            <DialogActions sx={{ padding: "16px 24px" }}>

                <Button
                    variant="outlined"
                    onClick={() => setOpen(false)}
                >
                    Zatvori
                </Button>

            </DialogActions>

        </Dialog>
    );
};

export default OrderDetailsDialog;