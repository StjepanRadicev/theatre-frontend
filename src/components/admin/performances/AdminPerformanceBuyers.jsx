import React from "react";
import { useSelector } from "react-redux";

import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";

import {
    TextField,
    InputAdornment,
} from "@mui/material";

import { FaSearch } from "react-icons/fa";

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
    },

    {
        field: "email",
        headerName: "E-mail",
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
    },

    {
        field: "totalAmount",
        headerName: "Ukupan iznos",
        width: 160,
        align: "right",
        headerAlign: "right",
        sortable: false,

        renderCell: (params) => (
            <span className="font-semibold text-slate-700">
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
        String(buyersPerformanceId) ===
        String(performanceId);


    const rows = isCurrentPerformance

        ? performanceBuyers.map((buyer) => ({

            id: buyer.email,

            userName: buyer.userName || "—",

            email: buyer.email,

            ticketCount: buyer.ticketCount,

            totalAmount: buyer.totalAmount,
        }))

        : [];


    const totalBuyers = isCurrentPerformance
        ? buyersPagination.totalElements ?? 0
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


            <div className="flex flex-wrap justify-between items-center gap-3">

                <h2 className="text-xl font-bold text-slate-800">

                    Kupci izvedbe

                </h2>

                <span className="text-sm text-slate-500">

                    {search.trim()
                        ? "Pronađeni kupci"
                        : "Ukupan broj kupaca"}
                    : {totalBuyers}

                </span>

            </div>


            <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-5 space-y-5">


                {/* Pretraživanje */}

                <TextField

                    size="small"

                    placeholder="Pretraži korisničko ime ili e-mail..."

                    value={search}

                    onChange={handleSearchChange}

                    fullWidth

                    sx={{
                        maxWidth: 420,
                    }}

                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaSearch size={14} />
                                </InputAdornment>
                            ),
                        },
                    }}
                />


                {/* Tablica kupaca */}

                {isCurrentPerformance && buyersError ? (

                    <ErrorMessage
                        message={buyersError.message}
                    />

                ) : (

                    <div className="w-full overflow-x-auto">

                        <div style={{ minWidth: 700 }}>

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
                                    page: page,
                                    pageSize: 10,
                                }}

                                onPaginationModelChange={
                                    handlePaginationChange
                                }

                                pageSizeOptions={[10]}

                                disableRowSelectionOnClick

                                disableColumnResize

                                disableColumnMenu

                                rowHeight={52}

                                columnHeaderHeight={52}

                                autoHeight

                                localeText={{
                                    ...hrHR.components.MuiDataGrid
                                        .defaultProps.localeText,

                                    noRowsLabel:
                                        "Nema pronađenih kupaca.",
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