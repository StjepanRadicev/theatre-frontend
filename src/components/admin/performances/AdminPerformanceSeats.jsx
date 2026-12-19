import { useSelector } from "react-redux";
import SeatMap from "../../shared/SeatMap";
import Loader from "../../shared/Loader";
import ErrorMessage from "../../shared/ErrorMessage";

const AdminPerformanceSeats = ({ performanceId }) => {
    const {
        adminPerformanceSeats,
        adminSeatsLoading,
        adminSeatsError,
        adminSeatsPerformanceId,
    } = useSelector((state) => state.seats);

    if (
        adminSeatsLoading ||
        String(adminSeatsPerformanceId) !== String(performanceId)
    ) {
        return <Loader text="Učitavanje sjedala..." />;
    }

    if (adminSeatsError) {
        return <ErrorMessage message={adminSeatsError} />;
    }

    return (
        <section className="space-y-5">
            <h2 className="text-xl font-bold text-theatre-text">
                Raspored sjedala
            </h2>
            <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-4 sm:p-6">
                <SeatMap
                    seats={adminPerformanceSeats}
                    readOnly={true}
                />
            </div>
        </section>
    );
};

export default AdminPerformanceSeats;