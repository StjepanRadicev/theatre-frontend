import React, { useEffect, useState } from "react";

import {
    useDispatch,
    useSelector,
} from "react-redux";

import { Link } from "react-router-dom";

import { Pagination } from "@mui/material";

import {
    FaShoppingBag,
    FaTicketAlt,
    FaSyncAlt,
} from "react-icons/fa";

import {
    fetchMyOrders,
} from "../../store/actions";

import Loader from "../shared/Loader";
import ErrorMessage from "../shared/ErrorMessage";

import MyOrdersFilter from "./MyOrdersFilter";
import MyOrderCard from "./MyOrderCard";


const MyOrdersContent = ({ userId }) => {

    const dispatch = useDispatch();


    const [filter, setFilter] = useState("ALL");

    const [page, setPage] = useState(1);

    const [refreshKey, setRefreshKey] = useState(0);

    const [initialized, setInitialized] = useState(false);


    const {

        myOrders,
        myOrdersPagination,
        myOrdersStatistics,
        myOrdersLoading,
        myOrdersError,

    } = useSelector((state) => state.orders);


    // Brisanje korisničkih kupnji pri napuštanju stranice

    useEffect(() => {

        dispatch({
            type: "CLEAR_MY_ORDERS"
        });

        return () => {

            dispatch({
                type: "CLEAR_MY_ORDERS"
            });
        };

    }, [dispatch, userId]);


    // Dohvaćanje vlastitih kupnji

    useEffect(() => {

        const request = dispatch(

            fetchMyOrders({

                pageNumber: page - 1,

                pageSize: 10,

                filter,
            })
        );

        setInitialized(true);

        return () => request.abort();

    }, [
        dispatch,
        userId,
        page,
        filter,
        refreshKey,
    ]);


    const handleFilterChange = (newFilter) => {

        setFilter(newFilter);

        setPage(1);
    };


    const handlePageChange = (event, newPage) => {

        setPage(newPage);
    };


    const handleRefresh = () => {

        setRefreshKey((previous) => previous + 1);
    };


    // Skrivanje sadržaja u slučaju greške

    if (initialized && myOrdersError) {

        return (

            <div className="max-w-5xl mx-auto px-4 py-10">

                <ErrorMessage
                    message={myOrdersError.message}
                />

                <button

                    type="button"

                    onClick={handleRefresh}

                    className="mt-4 px-4 py-2 border border-slate-300 rounded-lg text-slate-700"

                >

                    Pokušaj ponovno

                </button>

            </div>
        );
    }


    return (

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8 min-h-screen">


            {/* Naslov stranice */}

            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Moje kupnje

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Pregled vaših kupnji i kupljenih ulaznica.

                    </p>

                </div>


                <button

                    type="button"

                    onClick={handleRefresh}

                    disabled={myOrdersLoading}

                    className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-50"

                >

                    <FaSyncAlt size={13} />

                    Osvježi podatke

                </button>

            </div>


            {/* Osobna statistika */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <p className="text-sm font-medium text-slate-500">

                            Ukupan broj kupnji

                        </p>

                        <div className="bg-blue-100 text-blue-700 p-3 rounded-lg">

                            <FaShoppingBag size={20} />

                        </div>

                    </div>


                    <p className="text-3xl font-bold text-slate-800 mt-3">

                        {initialized
                            ? myOrdersStatistics.totalOrders
                            : "—"}

                    </p>

                </div>


                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <p className="text-sm font-medium text-slate-500">

                            Kupljene ulaznice

                        </p>

                        <div className="bg-green-100 text-green-700 p-3 rounded-lg">

                            <FaTicketAlt size={20} />

                        </div>

                    </div>


                    <p className="text-3xl font-bold text-slate-800 mt-3">

                        {initialized
                            ? myOrdersStatistics.totalTickets
                            : "—"}

                    </p>

                </div>

            </div>


            {/* Filteri */}

            <MyOrdersFilter

                filter={filter}

                onFilterChange={handleFilterChange}

            />


            {/* Prikaz kupnji */}

            {!initialized || myOrdersLoading ? (

                <Loader />

            ) : myOrders.length === 0 ? (

                <div className="bg-white border border-slate-200 rounded-xl py-14 px-5 text-center space-y-4">

                    <FaTicketAlt
                        size={40}
                        className="mx-auto text-slate-300"
                    />

                    <h2 className="text-xl font-semibold text-slate-700">

                        {filter === "ALL"

                            ? "Još nemate kupnji."

                            : filter === "UPCOMING"

                            ? "Nemate nadolazećih izvedbi."

                            : "Nemate prošlih izvedbi."
                        }

                    </h2>


                    {filter === "ALL" && (

                        <Link

                            to="/performances"

                            className="inline-block bg-slate-800 text-white px-5 py-3 rounded-lg hover:bg-slate-700"

                        >

                            Pregledaj izvedbe

                        </Link>

                    )}

                </div>

            ) : (

                <div className="space-y-5">

                    {myOrders.map((order) => (

                        <MyOrderCard

                            key={order.orderId}

                            order={order}

                        />

                    ))}

                </div>

            )}


            {/* Paginacija */}

            {initialized &&
                !myOrdersLoading &&
                myOrdersPagination.totalPages > 1 && (

                <div className="flex justify-center pt-4">

                    <Pagination

                        count={
                            myOrdersPagination.totalPages
                        }

                        page={page}

                        onChange={handlePageChange}

                        color="primary"

                        shape="rounded"

                        showFirstButton

                        showLastButton

                    />

                </div>

            )}

        </main>
    );
};


const MyOrders = () => {

    const { user } = useSelector(
        (state) => state.auth
    );

    if (!user?.id) {
        return null;
    }

    return (

        <MyOrdersContent

            key={user.id}

            userId={user.id}

        />

    );
};

export default MyOrders;