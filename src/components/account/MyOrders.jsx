import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Pagination } from "@mui/material";
import { FaShoppingBag, FaTicketAlt, FaSyncAlt } from "react-icons/fa";
import { fetchMyOrders } from "../../store/actions";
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

    // Čišćenje korisničkih kupnji
    useEffect(() => {
        dispatch({ type: "CLEAR_MY_ORDERS" });

        return () => {
            dispatch({ type: "CLEAR_MY_ORDERS" });
        };
    }, [dispatch, userId]);

    // Dohvaćanje korisničkih kupnji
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
    }, [dispatch, userId, page, filter, refreshKey]);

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

    if (initialized && myOrdersError) {
        return (
            <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">
                <div className="max-w-5xl mx-auto px-4 py-10">
                    <ErrorMessage message={myOrdersError.message} />
                    <button
                        type="button"
                        onClick={handleRefresh}
                        className="mt-4 px-5 py-2.5 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                    >
                        Pokušaj ponovno
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
                {/* Naslov stranice */}
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <div className="border-l-4 border-theatre-primary pl-4">
                        <h1 className="text-3xl sm:text-4xl font-bold">
                            Moje kupnje
                        </h1>
                        <p className="text-theatre-muted text-sm mt-3">
                            Pregled vaših kupnji i kupljenih ulaznica.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleRefresh}
                        disabled={myOrdersLoading}
                        className="flex items-center gap-2 px-4 py-2.5 border border-theatre-border rounded-lg text-sm font-medium text-slate-300 hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FaSyncAlt size={13} className={myOrdersLoading ? "animate-spin" : ""} />
                        Osvježi podatke
                    </button>
                </div>

                {/* Osobna statistika */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-theatre-muted">
                                Ukupan broj kupnji
                            </p>
                            <div className="bg-blue-500/10 text-blue-400 border border-blue-500/20 p-3 rounded-lg">
                                <FaShoppingBag size={20} />
                            </div>
                        </div>
                        <p className="text-3xl font-bold mt-3">
                            {initialized ? myOrdersStatistics.totalOrders : "—"}
                        </p>
                    </div>

                    <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-theatre-muted">
                                Kupljene ulaznice
                            </p>
                            <div className="bg-green-500/10 text-green-400 border border-green-500/20 p-3 rounded-lg">
                                <FaTicketAlt size={20} />
                            </div>
                        </div>
                        <p className="text-3xl font-bold mt-3">
                            {initialized ? myOrdersStatistics.totalTickets : "—"}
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
                    <div className="bg-theatre-surface border border-theatre-border rounded-xl py-14 px-5 text-center space-y-4">
                        <div className="w-20 h-20 mx-auto flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-full">
                            <FaTicketAlt size={36} className="text-blue-400" />
                        </div>
                        <h2 className="text-xl font-semibold text-theatre-text">
                            {filter === "ALL"
                                ? "Još nemate kupnji."
                                : filter === "UPCOMING"
                                ? "Nemate nadolazećih izvedbi."
                                : "Nemate prošlih izvedbi."}
                        </h2>
                        {filter === "ALL" && (
                            <Link
                                to="/performances"
                                className="inline-block bg-theatre-primary hover:bg-theatre-primary-hover text-white px-5 py-3 rounded-lg text-sm font-semibold transition-colors"
                            >
                                Pregledaj izvedbe
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="space-y-5">
                        {myOrders.map((order) => (
                            <MyOrderCard key={order.orderId} order={order} />
                        ))}
                    </div>
                )}

                {/* Paginacija */}
                {initialized && !myOrdersLoading && myOrdersPagination.totalPages > 1 && (
                    <div className="flex justify-center pt-4">
                        <Pagination
                            count={myOrdersPagination.totalPages}
                            page={page}
                            onChange={handlePageChange}
                            color="primary"
                            shape="rounded"
                            showFirstButton
                            showLastButton
                            sx={{
                                "& .MuiPaginationItem-root": {
                                    color: "#cbd5e1",
                                    fontFamily: "Montserrat, sans-serif",
                                },
                                "& .MuiPaginationItem-root:hover": {
                                    bgcolor: "#334155",
                                },
                                "& .MuiPaginationItem-root.Mui-selected": {
                                    bgcolor: "#2563eb",
                                    color: "#ffffff",
                                },
                                "& .MuiPaginationItem-root.Mui-selected:hover": {
                                    bgcolor: "#1d4ed8",
                                },
                            }}
                        />
                    </div>
                )}
            </div>
        </main>
    );
};

const MyOrders = () => {
    const { user } = useSelector((state) => state.auth);

    if (!user?.id) return null;

    return <MyOrdersContent key={user.id} userId={user.id} />;
};

export default MyOrders;