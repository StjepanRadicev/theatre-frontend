import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";
import { FaArrowLeft, FaShoppingBag, FaUser } from "react-icons/fa";

import { getOrdersByUserId } from "../../../store/actions";
import { adminOrderTableColumn } from "../../helper/tableColumn";
import OrderDetailsDialog from "../orders/OrderDetailsDialog";
import ErrorMessage from "../../shared/ErrorMessage";
import Loader from "../../shared/Loader";

const AdminUserOrders = () => {
    const { userId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const userName = location.state?.userName;

    const { userOrders, userOrdersPagination } = useSelector(
        (state) => state.orders
    );

    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    const [selectedOrder, setSelectedOrder] = useState(null);
    const [open, setOpen] = useState(false);

    // Dohvaćanje kupnji korisnika
    useEffect(() => {
        dispatch(
            getOrdersByUserId(
                userId,
                "pageNumber=0&pageSize=10&sortBy=orderDate&sortOrder=desc"
            )
        );
    }, [dispatch, userId]);

    // Povratak na popis korisnika
    const handleBack = () => {
        navigate(
            `/admin/users${location.state?.returnSearch || ""}`
        );
    };

    // Paginacija
    const handlePaginationChange = (paginationModel) => {
        if (
            paginationModel.page === userOrdersPagination?.pageNumber &&
            paginationModel.pageSize === userOrdersPagination?.pageSize
        ) {
            return;
        }

        const queryString = new URLSearchParams({
            pageNumber: String(paginationModel.page),
            pageSize: String(paginationModel.pageSize),
            sortBy: "orderDate",
            sortOrder: "desc",
        }).toString();

        dispatch(getOrdersByUserId(userId, queryString));
    };

    // Priprema podataka za tablicu
    const tableRecords = (userOrders || []).map((order) => {
        const orderItems = order.orderItems || [];

        const showNames = [
            ...new Set(
                orderItems
                    .map((item) => item.performanceName)
                    .filter(Boolean)
            ),
        ];

        return {
            id: order.orderId,
            userName: order.userName,
            email: order.email,
            showNames,
            ticketCount: orderItems.length,
            orderDate: order.orderDate,
            totalAmount: order.totalAmount,
            orderItems,
        };
    });

    // Pregled detalja kupnje
    const handleViewDetails = (order) => {
        setSelectedOrder(order);
        setOpen(true);
    };

    // Uklanjanje nepotrebnih stupaca
    const columns = adminOrderTableColumn(handleViewDetails)
        .filter(
            (column) =>
                column.field !== "userName" &&
                column.field !== "email"
        );

    const displayedUserName =
        userName ||
        userOrders?.[0]?.userName ||
        `#${userId}`;

    const totalOrders = userOrdersPagination?.totalElements ?? 0;
    const emptyOrders = tableRecords.length === 0;

    return (
        <div className="space-y-8 pb-8">
            {/* Povratak na korisnike */}
            <div className="flex items-center">
                <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 text-sm font-medium text-theatre-muted hover:text-blue-400 transition-colors duration-200 cursor-pointer"
                >
                    <FaArrowLeft size={14} />
                    Povratak na korisnike
                </button>
            </div>

            {/* Zaglavlje */}
            <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="border-l-4 border-theatre-primary pl-4">
                    <h1 className="text-3xl font-bold text-theatre-text">
                        Kupnje korisnika
                    </h1>

                    <div className="flex items-center gap-2 mt-3">
                        <FaUser
                            size={14}
                            className="text-blue-400"
                        />
                        <span className="text-base font-semibold text-blue-400 break-all">
                            {displayedUserName}
                        </span>
                    </div>
                </div>

                {!isLoading && !errorMessage && (
                    <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3">
                        <FaShoppingBag
                            size={20}
                            className="text-blue-400"
                        />
                        <span className="text-sm font-medium text-blue-400">
                            Ukupan broj kupnji:
                            <span className="font-bold ml-2">
                                {totalOrders}
                            </span>
                        </span>
                    </div>
                )}
            </div>

            {/* Prikaz sadržaja */}
            {isLoading ? (
                <Loader text="Učitavanje kupnji korisnika..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : emptyOrders && totalOrders === 0 ? (
                <div className="flex flex-col items-center justify-center bg-theatre-surface border border-theatre-border rounded-xl py-20 px-5 text-center">
                    <FaShoppingBag
                        size={55}
                        className="text-slate-500 mb-5"
                    />

                    <h2 className="text-xl font-semibold text-theatre-text">
                        Korisnik još nema kupnji
                    </h2>

                    <p className="text-sm text-theatre-muted mt-2">
                        Za odabranog korisnika nema evidentiranih kupnji.
                    </p>
                </div>
            ) : (
                <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm overflow-hidden">
                    <div className="w-full overflow-x-auto">
                        <DataGrid
                            className="w-full"
                            rows={tableRecords}
                            columns={columns}
                            paginationMode="server"
                            rowCount={totalOrders}
                            paginationModel={{
                                page: userOrdersPagination?.pageNumber ?? 0,
                                pageSize: userOrdersPagination?.pageSize || 10,
                            }}
                            onPaginationModelChange={handlePaginationChange}
                            pageSizeOptions={[10]}
                            disableRowSelectionOnClick
                            disableColumnMenu
                            disableColumnResize
                            rowHeight={60}
                            columnHeaderHeight={56}
                            pagination
                            autoHeight
                            localeText={{
                                ...hrHR.components.MuiDataGrid
                                    .defaultProps.localeText,
                                noRowsLabel: "Nema pronađenih kupnji.",
                                noResultsOverlayLabel: "Nema rezultata.",
                            }}
                            slotProps={{
                                pagination: {
                                    showFirstButton: true,
                                    showLastButton: true,
                                },
                            }}
                            sx={{
                                backgroundColor: "#1e293b",
                                color: "#cbd5e1",
                                border: "none",
                                borderRadius: "12px",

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
                                    color: "#f8fafc",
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
                                    transition: "background-color 0.2s ease",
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
                                "& .MuiDataGrid-cell:focus-visible": {
                                    outline: "2px solid #3b82f6",
                                    outlineOffset: "-2px",
                                },
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Detalji kupnje */}
            <OrderDetailsDialog
                open={open}
                setOpen={setOpen}
                order={selectedOrder}
            />
        </div>
    );
};

export default AdminUserOrders;