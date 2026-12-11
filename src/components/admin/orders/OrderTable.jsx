import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useSearchParams } from "react-router-dom";
import { hrHR } from "@mui/x-data-grid/locales";

import { adminOrderTableColumn } from "../../helper/tableColumn";
import OrderDetailsDialog from "./OrderDetailsDialog";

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

        // Jedinstvene izvedbe unutar narudžbe
        const performances = Array.from(
            new Map(
                orderItems.map((item) => [
                    item.performanceId,
                    item
                ])
            ).values()
        );

        // Jedinstveni nazivi predstava
        const showNames = [
            ...new Set(
                performances
                    .map((item) => item.performanceName)
                    .filter(Boolean)
            )
        ];

        

        return {
            id: order.orderId,
            userName: order.userName,
            email: order.email,
            showNames: showNames,
            performances: performances,
            performanceCount: performances.length,
            ticketCount: orderItems.length,
            orderDate: order.orderDate,
            totalAmount: order.totalAmount,
            orderItems: orderItems,
        };
    });

    const handleViewOrder = (order) => {

            setSelectedOrder(order);
            setDetailsDialogOpen(true);
        };


    const handlePaginationChange = (paginationModel) => {

        if (paginationModel.page === currentPage) return;

        const params = new URLSearchParams(searchParams);

        params.set(
            "page",
            String(paginationModel.page + 1)
        );

        setSearchParams(params);
    };

    return (
      <>
        <DataGrid
            className="w-full"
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
            //rowHeight={75}
            localeText={
                hrHR.components.MuiDataGrid.defaultProps.localeText
            }
        />

        <OrderDetailsDialog
            open={detailsDialogOpen}
            setOpen={setDetailsDialogOpen}
            order={selectedOrder}
        />
        </>
    );
};

export default OrderTable;