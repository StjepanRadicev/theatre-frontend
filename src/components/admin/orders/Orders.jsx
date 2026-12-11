import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import OrderTable from "./OrderTable";
import { useSelector } from "react-redux";
import useOrderFilter from "../../../hooks/useOrderFilter";
import ErrorMessage from "../../shared/ErrorMessage";
import Loader from "../../shared/Loader";
import OrderFilter from "./OrderFilter";

const Orders = () => {

    const { adminOrders, pagination } = useSelector(
        (state) => state.orders
    );

    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    useOrderFilter();

    const emptyOrder =
        !adminOrders || adminOrders.length === 0;

        if (errorMessage && !isLoading) {
    return <ErrorMessage message={errorMessage} />;
}
    return (
        <div className="pb-6 pt-20">

            <h1 className="text-slate-800 text-3xl text-center font-bold pb-6 uppercase">
                Sve kupnje
            </h1>

            <OrderFilter />

            {isLoading ? (

                <Loader />

            ) : errorMessage ? (

                <ErrorMessage message={errorMessage} />

            ) : emptyOrder ? (

                <div className="flex flex-col items-center justify-center text-gray-600 py-10">

                    <FaShoppingCart
                        size={50}
                        className="mb-3"
                    />

                    <h2 className="text-2xl font-semibold">
                        Nema pronađenih kupnji
                    </h2>

                </div>

            ) : (

                <OrderTable
                    adminOrders={adminOrders}
                    pagination={pagination}
                />

            )}

        </div>
    );
};

export default Orders;