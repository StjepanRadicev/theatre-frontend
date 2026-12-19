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
    IconButton,
} from "@mui/material";
import { FaShoppingBag, FaCalendarAlt, FaTheaterMasks } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";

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

const tableStyles = {
    "& .MuiTableCell-root": {
        color: "#e2e8f0",
        borderColor: "#334155",
        fontFamily: "Montserrat, sans-serif",
        fontSize: "13px",
        padding: "12px 16px",
    },
    "& .MuiTableCell-head": {
        backgroundColor: "#0f172a",
        color: "#94a3b8",
        fontWeight: 600,
    },
    "& .MuiTableBody-root .MuiTableRow-root:hover": {
        backgroundColor: "rgba(148, 163, 184, 0.05)",
    },
};

const OrderDetailsDialog = ({ open, setOpen, order }) => {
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
            performance.totalAmount += Number(item.orderedPerformancePrice);

            return groups;
        }, new Map()).values()
    );

    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth
            maxWidth="md"
            slotProps={{
                paper: {
                    sx: {
                        backgroundColor: "#0f172a",
                        color: "#f8fafc",
                        border: "1px solid #334155",
                        borderRadius: "16px",
                        backgroundImage: "none",
                        fontFamily: "Montserrat, sans-serif",
                    },
                },
            }}
        >
            <DialogTitle sx={{ padding: "20px 24px" }}>
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 shrink-0 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-lg">
                            <FaShoppingBag size={20} className="text-blue-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-theatre-text">
                                Detalji kupnje #{order?.id}
                            </h2>
                            <p className="text-xs text-theatre-muted mt-1">
                                Pregled kupnje i kupljenih ulaznica
                            </p>
                        </div>
                    </div>
                    <IconButton
                        onClick={() => setOpen(false)}
                        aria-label="Zatvori detalje kupnje"
                        sx={{
                            color: "#94a3b8",
                            "&:hover": {
                                color: "#f8fafc",
                                backgroundColor: "#334155",
                            },
                        }}
                    >
                        <RxCross1 size={18} />
                    </IconButton>
                </div>
            </DialogTitle>

            <DialogContent
                dividers
                sx={{
                    borderColor: "#334155",
                    padding: { xs: "16px", sm: "24px" },
                }}
            >
                <div className="space-y-6">
                    {/* Osnovni podaci o kupnji */}
                    <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5">
                        <h3 className="text-sm font-semibold text-theatre-text mb-5">
                            Podaci o kupnji
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    Korisničko ime
                                </p>
                                <p className="text-sm font-medium text-theatre-text">
                                    {order?.userName || "—"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    E-mail adresa
                                </p>
                                <p className="text-sm font-medium text-theatre-text break-all">
                                    {order?.email || "—"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    Datum kupnje
                                </p>
                                <p className="text-sm font-medium text-theatre-text">
                                    {formatDateTime(order?.orderDate)}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    Ukupan broj ulaznica
                                </p>
                                <p className="text-sm font-medium text-theatre-text">
                                    {orderItems.length}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Kupljene ulaznice */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-theatre-text">
                            Kupljene ulaznice
                        </h3>

                        {groupedPerformances.map((performance) => (
                            <div
                                key={performance.performanceId}
                                className="bg-theatre-surface border border-theatre-border rounded-xl overflow-hidden"
                            >
                                {/* Podaci o izvedbi */}
                                <div className="p-5 border-b border-theatre-border">
                                    <h4 className="text-lg font-semibold text-theatre-text mb-3">
                                        {performance.performanceName}
                                    </h4>
                                    <div className="flex flex-wrap gap-4 text-sm text-theatre-muted">
                                        <div className="flex items-center gap-2">
                                            <FaTheaterMasks className="text-blue-400" />
                                            {performance.hallName}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-blue-400" />
                                            {formatDateTime(performance.performanceDateTime)}
                                        </div>
                                    </div>
                                </div>

                                {/* Sjedala */}
                                <div className="overflow-x-auto">
                                    <Table size="small" sx={tableStyles}>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell align="center">Dio dvorane</TableCell>
                                                <TableCell align="center">Red</TableCell>
                                                <TableCell align="center">Sjedalo</TableCell>
                                                <TableCell align="right">Cijena</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {performance.tickets.map((ticket, index) => (
                                                <TableRow key={index}>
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
                                                        {formatCurrency(ticket.orderedPerformancePrice)}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>

                                {/* Međuzbroj izvedbe */}
                                <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-theatre-bg border-t border-theatre-border">
                                    <span className="text-sm text-theatre-muted">
                                        Broj ulaznica: {performance.tickets.length}
                                    </span>
                                    <span className="text-sm font-semibold text-theatre-text">
                                        Ukupno: {formatCurrency(performance.totalAmount)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Ukupan iznos kupnje */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                        <div>
                            <p className="text-sm font-semibold text-green-400">
                                Ukupno plaćeno
                            </p>
                            <p className="text-xs text-theatre-muted mt-1">
                                Ukupan iznos kupnje
                            </p>
                        </div>
                        <span className="text-2xl font-bold text-green-400 tabular-nums">
                            {formatCurrency(order?.totalAmount)}
                        </span>
                    </div>
                </div>
            </DialogContent>

            <DialogActions sx={{ padding: "16px 24px" }}>
                <Button
                    variant="outlined"
                    onClick={() => setOpen(false)}
                    sx={{
                        color: "#cbd5e1",
                        borderColor: "#475569",
                        borderRadius: "8px",
                        textTransform: "none",
                        padding: "8px 20px",
                        "&:hover": {
                            backgroundColor: "#334155",
                            borderColor: "#64748b",
                        },
                    }}
                >
                    Zatvori
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default OrderDetailsDialog;