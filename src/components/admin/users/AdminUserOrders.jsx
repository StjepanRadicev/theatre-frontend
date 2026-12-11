import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";

import { getOrdersByUserId } from "../../../store/actions";
import { adminOrderTableColumn } from "../../helper/tableColumn";

import OrderDetailsDialog from "../orders/OrderDetailsDialog";
import ErrorMessage from "../../shared/ErrorMessage";
import Loader from "../../shared/Loader";

const AdminUserOrders = () => {

    const { userId } = useParams();
    const dispatch = useDispatch();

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

    useEffect(() => {
        dispatch(
            getOrdersByUserId(
                userId,
                "pageNumber=0&pageSize=10&sortBy=orderDate&sortOrder=desc"
            )
        );
    }, [dispatch, userId]);

    const handlePaginationChange = (paginationModel) => {

        if (
            paginationModel.page === userOrdersPagination?.pageNumber &&
            paginationModel.pageSize === userOrdersPagination?.pageSize
        ) {
            return;
        }

        const queryString = new URLSearchParams({
            pageNumber: paginationModel.page.toString(),
            pageSize: paginationModel.pageSize.toString(),
            sortBy: "orderDate",
            sortOrder: "desc",
        }).toString();

        dispatch(getOrdersByUserId(userId, queryString));
    };

    const tableRecords = (userOrders || []).map((order) => {

        const orderItems = order.orderItems || [];

        const showNames = [
            ...new Set(
                orderItems
                    .map((item) => item.performanceName)
                    .filter(Boolean)
            )
        ];

        return {
            id: order.orderId,
            userName: order.userName,
            email: order.email,
            showNames: showNames,
            ticketCount: orderItems.length,
            orderDate: order.orderDate,
            totalAmount: order.totalAmount,
            orderItems: orderItems,
        };
    });

    const handleViewDetails = (order) => {

        setSelectedOrder(order);
        setOpen(true);
    };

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

    return (
        <div className="p-6">

            <h1 className="text-2xl font-semibold text-slate-800 mb-6">
                Kupnje korisnika: {displayedUserName}
            </h1>

            {isLoading ? (

                <Loader />

            ) : errorMessage ? (

                <ErrorMessage message={errorMessage} />

            ) : (

                <DataGrid
                    className="w-full"
                    rows={tableRecords}
                    columns={columns}
                    paginationMode="server"
                    rowCount={
                        userOrdersPagination?.totalElements ?? 0
                    }
                    paginationModel={{
                        page: userOrdersPagination?.pageNumber ?? 0,
                        pageSize: userOrdersPagination?.pageSize || 10,
                    }}
                    onPaginationModelChange={handlePaginationChange}
                    pageSizeOptions={[10]}
                    disableRowSelectionOnClick
                    disableColumnMenu
                    disableColumnResize
                    pagination
                    localeText={{
                        ...hrHR.components.MuiDataGrid.defaultProps.localeText,
                        noRowsLabel: "Korisnik nema kupnji",
                    }}
                />

            )}

            <OrderDetailsDialog
                open={open}
                setOpen={setOpen}
                order={selectedOrder}
            />

        </div>
    );
};

export default AdminUserOrders;