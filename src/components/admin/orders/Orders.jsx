import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import useOrderFilter from "../../../hooks/useOrderFilter";
import OrderTable from "./OrderTable";
import OrderFilter from "./OrderFilter";
import ErrorMessage from "../../shared/ErrorMessage";
import Loader from "../../shared/Loader";

const Orders = () => {
    const { adminOrders, pagination } = useSelector((state) => state.orders);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    useOrderFilter();

    const emptyOrder = !adminOrders || adminOrders.length === 0;

    return (
        <div className="space-y-6">
            {/* Zaglavlje */}
            <div className="border-l-4 border-theatre-primary pl-4">
                <h1 className="text-3xl font-bold text-theatre-text">
                    Sve kupnje
                </h1>
                <p className="text-sm text-theatre-muted mt-2">
                    Pregled i pretraživanje svih korisničkih kupnji.
                </p>
            </div>

            {/* Filteri */}
            <OrderFilter />

            {/* Prikaz kupnji */}
            {isLoading ? (
                <Loader text="Učitavanje kupnji..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : emptyOrder ? (
                <div className="flex flex-col items-center justify-center bg-theatre-surface border border-theatre-border rounded-xl py-14 px-5 text-center">
                    <div className="w-20 h-20 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-full mb-5">
                        <FaShoppingCart size={34} className="text-blue-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-theatre-text">
                        Nema pronađenih kupnji
                    </h2>
                    <p className="text-sm text-theatre-muted mt-2">
                        Nema kupnji koje odgovaraju zadanim kriterijima.
                    </p>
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