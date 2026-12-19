import { useEffect } from "react";
import DashboarsOverview from "./DashboarsOverview";
import { FaCalendarAlt, FaShoppingCart, FaTicketAlt, FaSyncAlt } from "react-icons/fa";
import { RiMoneyEuroCircleFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import {
    analyticsAction,
    monthlyRevenueAction,
    showOccupancyAction,
    monthlySoldTicketsAction,
} from "../../../store/actions";
import MonthlyRevenueChart from "./MonthlyRevenueChart";
import ShowOccupancyChart from "./ShowOccupancyChart";
import MonthlySoldTicketsChart from "./MonthlySoldTicketsChart";
import Loader from "../../shared/Loader";
import ErrorMessage from "../../shared/ErrorMessage";

const Dashboard = () => {
    const dispatch = useDispatch();
    const { isLoading, errorMessage } = useSelector((state) => state.errors);
    const {
        analytics: {
            performanceCount,
            totalRevenue,
            totalOrders,
            totalSoldTickets,
        },
        monthlyRevenue,
        monthlySoldTickets,
        showOccupancy,
    } = useSelector((state) => state.admin);

    useEffect(() => {
        dispatch(analyticsAction());
        dispatch(monthlyRevenueAction());
        dispatch(showOccupancyAction());
        dispatch(monthlySoldTicketsAction());
    }, [dispatch]);

    const handleRefresh = () => {
        dispatch(analyticsAction());
        dispatch(monthlyRevenueAction());
        dispatch(showOccupancyAction());
        dispatch(monthlySoldTicketsAction());
    };

    return (
        <div className="space-y-8">
            {/* Zaglavlje */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="border-l-4 border-theatre-primary pl-4">
                    <h1 className="text-3xl font-bold text-theatre-text">
                        Nadzorna ploča
                    </h1>
                    <p className="text-sm text-theatre-muted mt-2">
                        Pregled poslovanja i statistike kazališta.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleRefresh}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-4 py-2.5 border border-theatre-border rounded-lg text-sm font-medium text-slate-300 hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FaSyncAlt size={13} className={isLoading ? "animate-spin" : ""} />
                    Osvježi podatke
                </button>
            </div>

            {isLoading ? (
                <Loader text="Učitavanje statistike..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : (
                <>
                    {/* Statističke kartice */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-5">
                      <DashboarsOverview
                          title="Ukupno izvedbi"
                          amount={performanceCount}
                          Icon={FaCalendarAlt}
                          color="blue"
                      />
                      <DashboarsOverview
                          title="Ukupno narudžbi"
                          amount={totalOrders}
                          Icon={FaShoppingCart}
                          color="purple"
                      />
                      <DashboarsOverview
                          title="Prodane ulaznice"
                          amount={totalSoldTickets}
                          Icon={FaTicketAlt}
                          color="green"
                      />
                      <DashboarsOverview
                          title="Ukupan prihod"
                          amount={totalRevenue}
                          Icon={RiMoneyEuroCircleFill}
                          color="yellow"
                          revenue
                      />
                  </div>

                    {/* Mjesečna statistika */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold text-theatre-text">
                            Mjesečna statistika
                        </h2>
                        <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
                            <div className="min-w-0">
                                <MonthlyRevenueChart monthlyRevenue={monthlyRevenue} />
                            </div>
                            <div className="min-w-0">
                                <MonthlySoldTicketsChart monthlySoldTickets={monthlySoldTickets} />
                            </div>
                        </div>
                    </section>

                    {/* Popunjenost */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold text-theatre-text">
                            Popunjenost izvedbi
                        </h2>
                        <ShowOccupancyChart showOccupancy={showOccupancy} />
                    </section>
                </>
            )}
        </div>
    );
};

export default Dashboard;