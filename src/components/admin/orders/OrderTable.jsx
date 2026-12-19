import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useSearchParams } from "react-router-dom";
import { hrHR } from "@mui/x-data-grid/locales";
import { adminOrderTableColumn } from "../../helper/tableColumn";
import OrderDetailsDialog from "./OrderDetailsDialog";

const dataGridStyles = {
    backgroundColor: "#1e293b",
    color: "#f8fafc",
    border: "1px solid #334155",
    borderRadius: "12px",
    fontFamily: "Montserrat, sans-serif",
    fontSize: "13px",
    "--DataGrid-containerBackground": "#0f172a",
    "--DataGrid-rowBorderColor": "#334155",
    "& .MuiDataGrid-columnHeaders": {
        backgroundColor: "#0f172a",
        borderBottom: "1px solid #334155",
    },
    "& .MuiDataGrid-columnHeader": {
        backgroundColor: "#0f172a",
        color: "#cbd5e1",
    },
    "& .MuiDataGrid-columnHeaderTitle": {
        fontWeight: 600,
    },
    "& .MuiDataGrid-cell": {
        borderColor: "#334155",
    },
    "& .MuiDataGrid-row:hover": {
        backgroundColor: "#334155",
    },
    "& .MuiDataGrid-row.Mui-selected": {
        backgroundColor: "rgba(37, 99, 235, 0.12)",
    },
    "& .MuiDataGrid-footerContainer": {
        backgroundColor: "#0f172a",
        borderTop: "1px solid #334155",
    },
    "& .MuiTablePagination-root": {
        color: "#94a3b8",
        fontFamily: "Montserrat, sans-serif",
    },
    "& .MuiIconButton-root": {
        color: "#94a3b8",
    },
    "& .MuiIconButton-root:hover": {
        color: "#f8fafc",
        backgroundColor: "rgba(148, 163, 184, 0.1)",
    },
    "& .MuiIconButton-root.Mui-disabled": {
        color: "#475569",
    },
    "& .MuiDataGrid-columnSeparator": {
        color: "#334155",
    },
    "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
        outline: "1px solid #3b82f6",
    },
    "& .MuiDataGrid-overlay": {
        backgroundColor: "#1e293b",
        color: "#94a3b8",
    },
};

const OrderTable = ({ adminOrders, pagination }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

    const currentPage = Math.max(
        0,
        (Number(searchParams.get("page")) || 1) - 1
    );

    const tableRecords = (adminOrders || []).map((order) => {
        const orderItems = order.orderItems || [];

        // Jedinstvene izvedbe unutar kupnje
        const performances = Array.from(
            new Map(
                orderItems.map((item) => [item.performanceId, item])
            ).values()
        );

        // Jedinstveni nazivi predstava
        const showNames = [
            ...new Set(
                performances
                    .map((item) => item.performanceName)
                    .filter(Boolean)
            ),
        ];

        return {
            id: order.orderId,
            userName: order.userName,
            email: order.email,
            showNames,
            performances,
            performanceCount: performances.length,
            ticketCount: orderItems.length,
            orderDate: order.orderDate,
            totalAmount: order.totalAmount,
            orderItems,
        };
    });

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setDetailsDialogOpen(true);
    };

    const handlePaginationChange = (paginationModel) => {
        if (paginationModel.page === currentPage) return;

        const params = new URLSearchParams(searchParams);
        params.set("page", String(paginationModel.page + 1));
        setSearchParams(params);
    };

    return (
        <>
            <section className="bg-theatre-surface border border-theatre-border rounded-xl p-4 sm:p-5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                        <h2 className="text-lg font-semibold text-theatre-text">
                            Popis kupnji
                        </h2>
                        <p className="text-xs text-theatre-muted mt-1">
                            Pregled evidentiranih korisničkih kupnji.
                        </p>
                    </div>
                    <span className="text-sm text-theatre-muted bg-theatre-bg border border-theatre-border rounded-lg px-3 py-2">
                        Broj rezultata: {pagination?.totalElements ?? 0}
                    </span>
                </div>

                <div className="w-full min-w-0">
                    <DataGrid
                        rows={tableRecords}
                        columns={adminOrderTableColumn(handleViewOrder)}
                        paginationMode="server"
                        rowCount={pagination?.totalElements || 0}
                        paginationModel={{
                            page: currentPage,
                            pageSize: pagination?.pageSize || 10,
                        }}
                        onPaginationModelChange={handlePaginationChange}
                        pageSizeOptions={[10]}
                        disableRowSelectionOnClick
                        disableColumnResize
                        pagination
                        localeText={hrHR.components.MuiDataGrid.defaultProps.localeText}
                        sx={dataGridStyles}
                    />
                </div>
            </section>

            <OrderDetailsDialog
                open={detailsDialogOpen}
                setOpen={setDetailsDialogOpen}
                order={selectedOrder}
            />
        </>
    );
};

export default OrderTable;