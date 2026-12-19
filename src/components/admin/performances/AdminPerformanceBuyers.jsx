import { useSelector } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";
import { TextField, InputAdornment } from "@mui/material";
import { FaSearch, FaUsers } from "react-icons/fa";
import ErrorMessage from "../../shared/ErrorMessage";

const formatCurrency = (value) => {
    return Number(value ?? 0).toLocaleString("hr-HR", {
        style: "currency",
        currency: "EUR",
    });
};

const columns = [
    {
        field: "userName",
        headerName: "Korisničko ime",
        flex: 1,
        minWidth: 150,
        sortable: false,
        renderCell: (params) => (
            <span className="font-medium text-theatre-text">
                {params.value || "—"}
            </span>
        ),
    },
    {
        field: "email",
        headerName: "E-mail adresa",
        flex: 1.5,
        minWidth: 220,
        sortable: false,
    },
    {
        field: "ticketCount",
        headerName: "Broj ulaznica",
        width: 140,
        align: "center",
        headerAlign: "center",
        sortable: false,
        renderCell: (params) => (
            <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg px-3 py-1 text-sm font-semibold">
                {params.value}
            </span>
        ),
    },
    {
        field: "totalAmount",
        headerName: "Ukupan iznos",
        width: 160,
        align: "right",
        headerAlign: "right",
        sortable: false,
        renderCell: (params) => (
            <span className="font-semibold text-green-400 tabular-nums">
                {formatCurrency(params.value)}
            </span>
        ),
    },
];

const AdminPerformanceBuyers = ({
    performanceId,
    search,
    setSearch,
    page,
    setPage,
}) => {
    const {
        performanceBuyers,
        buyersPagination,
        buyersLoading,
        buyersError,
        buyersPerformanceId,
    } = useSelector((state) => state.performances);

    const isCurrentPerformance =
        String(buyersPerformanceId) === String(performanceId);

    const rows = isCurrentPerformance
        ? (performanceBuyers || []).map((buyer) => ({
            id: buyer.email,
            userName: buyer.userName || "—",
            email: buyer.email,
            ticketCount: buyer.ticketCount,
            totalAmount: buyer.totalAmount,
        }))
        : [];

    const totalBuyers = isCurrentPerformance
        ? buyersPagination?.totalElements ?? 0
        : 0;

    const handleSearchChange = (event) => {
        setSearch(event.target.value);
        setPage(0);
    };

    const handlePaginationChange = (model) => {
        if (model.page !== page) {
            setPage(model.page);
        }
    };

    return (
        <section className="space-y-5">
            {/* Naslov i broj kupaca */}
            <div className="flex flex-wrap justify-between items-center gap-3">
                <h2 className="text-xl font-bold text-theatre-text">
                    Kupci izvedbe
                </h2>
                <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-lg px-4 py-2">
                    <FaUsers size={17} className="text-blue-400" />
                    <span className="text-sm font-medium text-blue-400">
                        {search.trim()
                            ? "Pronađeni kupci"
                            : "Ukupan broj kupaca"}
                        : {totalBuyers}
                    </span>
                </div>
            </div>

            <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-4 sm:p-6 space-y-5">
                {/* Pretraživanje */}
                <TextField
                    size="small"
                    placeholder="Pretraži korisničko ime ili e-mail..."
                    value={search}
                    onChange={handleSearchChange}
                    fullWidth
                    slotProps={{
                        htmlInput: {
                            "aria-label": "Pretraži kupce izvedbe",
                        },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaSearch
                                        size={14}
                                        className="text-slate-400"
                                    />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        maxWidth: 420,
                        "& .MuiOutlinedInput-root": {
                            color: "#f8fafc",
                            backgroundColor: "#0f172a",
                            borderRadius: "10px",
                            "& fieldset": {
                                borderColor: "#334155",
                            },
                            "&:hover fieldset": {
                                borderColor: "#64748b",
                            },
                            "&.Mui-focused fieldset": {
                                borderColor: "#3b82f6",
                            },
                        },
                        "& input::placeholder": {
                            color: "#94a3b8",
                            opacity: 1,
                        },
                    }}
                />

                {/* Tablica kupaca */}
                {isCurrentPerformance && buyersError ? (
                    <ErrorMessage message={buyersError.message} />
                ) : (
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[700px]">
                            <DataGrid
                                rows={rows}
                                columns={columns}
                                loading={
                                    buyersLoading ||
                                    !isCurrentPerformance
                                }
                                rowCount={totalBuyers}
                                pagination
                                paginationMode="server"
                                paginationModel={{
                                    page,
                                    pageSize: 10,
                                }}
                                onPaginationModelChange={
                                    handlePaginationChange
                                }
                                pageSizeOptions={[10]}
                                disableRowSelectionOnClick
                                disableColumnResize
                                disableColumnMenu
                                rowHeight={56}
                                columnHeaderHeight={54}
                                autoHeight
                                localeText={{
                                    ...hrHR.components.MuiDataGrid
                                        .defaultProps.localeText,
                                    noRowsLabel:
                                        "Nema pronađenih kupaca.",
                                }}
                                sx={{
                                    backgroundColor: "#1e293b",
                                    color: "#cbd5e1",
                                    border: "1px solid #334155",
                                    borderRadius: "12px",
                                    overflow: "hidden",

                                    "& .MuiDataGrid-columnHeaders": {
                                        backgroundColor: "#0f172a",
                                        borderBottom: "1px solid #334155",
                                    },
                                    "& .MuiDataGrid-columnHeader": {
                                        backgroundColor: "#0f172a",
                                        color: "#f8fafc",
                                    },
                                    "& .MuiDataGrid-columnHeaderTitle": {
                                        fontWeight: 600,
                                        fontSize: "14px",
                                    },
                                    "& .MuiDataGrid-columnSeparator": {
                                        color: "#334155",
                                    },
                                    "& .MuiDataGrid-cell": {
                                        borderColor: "#334155",
                                        fontSize: "14px",
                                    },
                                    "& .MuiDataGrid-row": {
                                        backgroundColor: "#1e293b",
                                        transition:
                                            "background-color 0.2s ease",
                                    },
                                    "& .MuiDataGrid-row:hover": {
                                        backgroundColor: "#334155",
                                    },
                                    "& .MuiDataGrid-footerContainer": {
                                        backgroundColor: "#0f172a",
                                        borderTop: "1px solid #334155",
                                    },
                                    "& .MuiTablePagination-root": {
                                        color: "#cbd5e1",
                                    },
                                    "& .MuiTablePagination-actions button": {
                                        color: "#cbd5e1",
                                    },
                                    "& .MuiTablePagination-actions button:hover": {
                                        backgroundColor: "#334155",
                                    },
                                    "& .MuiTablePagination-actions button.Mui-disabled": {
                                        color: "#64748b",
                                    },
                                    "& .MuiDataGrid-overlay": {
                                        backgroundColor: "#1e293b",
                                        color: "#94a3b8",
                                    },
                                    "& .MuiLinearProgress-root": {
                                        backgroundColor: "#334155",
                                    },
                                    "& .MuiLinearProgress-bar": {
                                        backgroundColor: "#3b82f6",
                                    },
                                    "& .MuiDataGrid-cell:focus-visible": {
                                        outline: "2px solid #3b82f6",
                                        outlineOffset: "-2px",
                                    },
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default AdminPerformanceBuyers;