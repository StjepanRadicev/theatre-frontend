import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
    FaArrowLeft,
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaTicketAlt,
    FaChair,
    FaEuroSign,
    FaChartPie,
    FaImage,
    FaSyncAlt,
} from "react-icons/fa";
import { LinearProgress } from "@mui/material";
import {
    getAdminPerformanceDetails,
    fetchPerformanceBuyers,
} from "../../../store/actions";
import { fetchAdminPerformanceSeats } from "../../../store/reducers/seatReducer";
import Loader from "../../shared/Loader";
import ErrorMessage from "../../shared/ErrorMessage";
import AdminPerformanceSeats from "./AdminPerformanceSeats";
import AdminPerformanceBuyers from "./AdminPerformanceBuyers";

const formatCurrency = (value) =>
    Number(value ?? 0).toLocaleString("hr-HR", {
        style: "currency",
        currency: "EUR",
    });

const formatPercentage = (value) =>
    Number(value ?? 0).toLocaleString("hr-HR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }) + " %";

const formatDate = (value) =>
    value
        ? new Date(value).toLocaleString("hr-HR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
        : "—";

const statusConfig = {
    DRAFT: {
        label: "Nacrt",
        style: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    },
    PUBLISHED: {
        label: "Objavljeno",
        style: "bg-green-500/10 text-green-400 border-green-500/20",
    },
    SOLD_OUT: {
        label: "Rasprodano",
        style: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    FINISHED: {
        label: "Završeno",
        style: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
};

const StatisticCard = ({ title, value, icon: Icon, color }) => {
    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 min-w-0 shadow-sm hover:border-slate-500 transition-colors">
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-theatre-muted">
                    {title}
                </p>
                <div className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-xl border ${color}`}>
                    <Icon size={22} />
                </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-theatre-text tabular-nums mt-4">
                {value ?? "—"}
            </p>
        </div>
    );
};

const AdminPerformanceDetails = () => {
    const { performanceId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [buyerSearch, setBuyerSearch] = useState("");
    const [buyerPage, setBuyerPage] = useState(0);
    const [debouncedBuyerSearch, setDebouncedBuyerSearch] = useState("");

    const {
        performanceDetails,
        detailsLoading,
        detailsError,
        buyersError,
        buyersPerformanceId,
    } = useSelector((state) => state.performances);

    // Debounce pretraživanja kupaca
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedBuyerSearch(buyerSearch.trim());
        }, 500);

        return () => clearTimeout(timeout);
    }, [buyerSearch]);

    // Dohvaćanje kupaca
    useEffect(() => {
        const request = dispatch(
            fetchPerformanceBuyers({
                performanceId,
                pageNumber: buyerPage,
                pageSize: 10,
                search: debouncedBuyerSearch,
            })
        );

        return () => request.abort();
    }, [dispatch, performanceId, buyerPage, debouncedBuyerSearch]);

    // Dohvaćanje detalja i sjedala
    useEffect(() => {
        dispatch(getAdminPerformanceDetails(performanceId));
        dispatch(fetchAdminPerformanceSeats(performanceId));
    }, [dispatch, performanceId]);

    const handleBack = () => {
        navigate(`/admin/performances${location.state?.returnSearch || ""}`);
    };

    const handleRefresh = () => {
        dispatch(getAdminPerformanceDetails(performanceId));
        dispatch(fetchAdminPerformanceSeats(performanceId));
        dispatch(
            fetchPerformanceBuyers({
                performanceId,
                pageNumber: buyerPage,
                pageSize: 10,
                search: debouncedBuyerSearch,
            })
        );
    };

    const hasCurrentDetails =
        performanceDetails &&
        String(performanceDetails.performance?.performanceId) === String(performanceId);

    const hasBuyersAccessError =
        String(buyersPerformanceId) === String(performanceId) &&
        [401, 403].includes(buyersError?.status);

    const performance = hasCurrentDetails ? performanceDetails.performance : null;
    const statistics = hasCurrentDetails ? performanceDetails.statistics : null;
    const duration = hasCurrentDetails ? performanceDetails.duration : null;

    const status = statusConfig[performance?.status] || {
        label: performance?.status || "—",
        style: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    };

    const occupancy = Math.min(
        100,
        Math.max(0, Number(statistics?.occupancyPercentage) || 0)
    );

    return (
        <div className="space-y-8">
            {/* Navigacija */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 text-sm font-medium text-theatre-muted hover:text-blue-400 transition-colors cursor-pointer"
                >
                    <FaArrowLeft size={14} />
                    Povratak na izvedbe
                </button>
                <button
                    type="button"
                    onClick={handleRefresh}
                    disabled={detailsLoading}
                    className="flex items-center gap-2 px-4 py-2.5 border border-theatre-border rounded-lg text-sm font-medium text-slate-300 hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FaSyncAlt size={13} className={detailsLoading ? "animate-spin" : ""} />
                    Osvježi podatke
                </button>
            </div>

            {/* Zaglavlje */}
            <div className="border-l-4 border-theatre-primary pl-4">
                <h1 className="text-3xl font-bold text-theatre-text">
                    Detalji izvedbe
                </h1>
                <p className="text-sm text-theatre-muted mt-2">
                    Pregled izvedbe, prodaje ulaznica i popunjenosti dvorane.
                </p>
            </div>

            {detailsLoading ? (
                <Loader text="Učitavanje detalja izvedbe..." />
            ) : detailsError ? (
                <ErrorMessage message={detailsError} />
            ) : !hasCurrentDetails ? (
                <Loader text="Učitavanje detalja izvedbe..." />
            ) : hasBuyersAccessError ? (
                <ErrorMessage message={buyersError.message} />
            ) : (
                <>
                    {/* Osnovni podaci izvedbe */}
                    <section className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-5 sm:p-6">
                        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">
                            {/* Fotografija */}
                            <div className="flex justify-center items-start">
                                {performance.image && performance.image !== "default.png" ? (
                                    <div className="w-full bg-theatre-navbar border border-theatre-border rounded-xl overflow-hidden p-2">
                                        <img
                                            src={performance.image}
                                            alt={performance.showName}
                                            className="w-full max-h-[350px] object-contain rounded-lg"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-full min-h-[260px] rounded-xl bg-theatre-bg border border-theatre-border flex flex-col items-center justify-center gap-3 text-theatre-muted">
                                        <FaImage size={45} className="text-slate-600" />
                                        <span className="text-sm">Nema fotografije</span>
                                    </div>
                                )}
                            </div>

                            {/* Informacije o izvedbi */}
                            <div className="space-y-5 min-w-0">
                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h2 className="text-2xl sm:text-3xl font-bold text-theatre-text">
                                            {performance.showName}
                                        </h2>
                                        <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${status.style}`}>
                                            {status.label}
                                        </span>
                                    </div>
                                    {performance.categoryName && (
                                        <span className="inline-flex bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg px-3 py-1 text-xs font-medium">
                                            {performance.categoryName}
                                        </span>
                                    )}
                                </div>

                                {/* Termin, dvorana i trajanje */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 py-5 border-y border-theatre-border">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                                            <FaMapMarkerAlt size={17} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-theatre-muted">Dvorana</p>
                                            <p className="text-sm font-semibold text-theatre-text mt-1">
                                                {performance.hallName || "—"}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                                            <FaCalendarAlt size={17} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-theatre-muted">Termin izvedbe</p>
                                            <p className="text-sm font-semibold text-theatre-text mt-1">
                                                {formatDate(performance.localDateTime)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                                            <FaClock size={17} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-theatre-muted">Trajanje</p>
                                            <p className="text-sm font-semibold text-theatre-text mt-1">
                                                {duration != null ? `${duration} min` : "—"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Cijene */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div className="bg-theatre-bg border border-theatre-border rounded-xl p-4">
                                        <p className="text-xs text-theatre-muted mb-2">
                                            Redovna cijena
                                        </p>
                                        <p className="text-xl font-semibold text-theatre-text tabular-nums">
                                            {formatCurrency(performance.price)}
                                        </p>
                                    </div>
                                    <div className="bg-theatre-bg border border-theatre-border rounded-xl p-4">
                                        <p className="text-xs text-theatre-muted mb-2">
                                            Popust
                                        </p>
                                        <p className={`text-xl font-semibold tabular-nums ${Number(performance.discount) > 0 ? "text-green-400" : "text-theatre-text"}`}>
                                            {performance.discount} %
                                        </p>
                                    </div>
                                    <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                                        <p className="text-xs text-theatre-muted mb-2">
                                            Cijena s popustom
                                        </p>
                                        <p className="text-xl font-semibold text-green-400 tabular-nums">
                                            {formatCurrency(performance.specialPrice)}
                                        </p>
                                    </div>
                                </div>

                                {/* Opis predstave */}
                                <div className="pt-4 border-t border-theatre-border">
                                    <h3 className="font-semibold text-theatre-text mb-2">
                                        Opis predstave
                                    </h3>
                                    <p className="text-sm leading-7 text-slate-300">
                                        {performance.showDescription || "Opis predstave nije dostupan."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Statistika izvedbe */}
                    <section className="space-y-5">
                        <div>
                            <h2 className="text-xl font-semibold text-theatre-text">
                                Statistika izvedbe
                            </h2>
                            <p className="text-sm text-theatre-muted mt-1">
                                Kapacitet dvorane, dostupnost sjedala i ostvareni prihod.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-5">
                            <StatisticCard
                                title="Ukupan kapacitet"
                                value={statistics.totalSeats}
                                icon={FaChair}
                                color="bg-slate-500/10 text-slate-300 border-slate-500/20"
                            />
                            <StatisticCard
                                title="Prodane ulaznice"
                                value={statistics.soldTickets}
                                icon={FaTicketAlt}
                                color="bg-green-500/10 text-green-400 border-green-500/20"
                            />
                            <StatisticCard
                                title="Dostupna sjedala"
                                value={statistics.availableSeats}
                                icon={FaChair}
                                color="bg-blue-500/10 text-blue-400 border-blue-500/20"
                            />
                            <StatisticCard
                                title="Privremeno zauzeta sjedala"
                                value={statistics.heldSeats}
                                icon={FaClock}
                                color="bg-amber-500/10 text-amber-400 border-amber-500/20"
                            />
                            <StatisticCard
                                title="Ostvareni prihod"
                                value={formatCurrency(statistics.totalRevenue)}
                                icon={FaEuroSign}
                                color="bg-green-500/10 text-green-400 border-green-500/20"
                            />
                            <StatisticCard
                                title="Popunjenost"
                                value={formatPercentage(statistics.occupancyPercentage)}
                                icon={FaChartPie}
                                color="bg-purple-500/10 text-purple-400 border-purple-500/20"
                            />
                        </div>

                        {/* Grafički prikaz popunjenosti */}
                        <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 sm:p-6 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                <div>
                                    <h3 className="font-semibold text-theatre-text">
                                        Popunjenost izvedbe
                                    </h3>
                                    <p className="text-xs text-theatre-muted mt-1">
                                        {statistics.soldTickets} od {statistics.totalSeats} ulaznica je prodano.
                                    </p>
                                </div>
                                <span className="text-sm font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-2 tabular-nums">
                                    {formatPercentage(statistics.occupancyPercentage)}
                                </span>
                            </div>

                            <LinearProgress
                                variant="determinate"
                                value={occupancy}
                                aria-label="Popunjenost izvedbe"
                                sx={{
                                    height: 12,
                                    borderRadius: 6,
                                    backgroundColor: "#0f172a",
                                    "& .MuiLinearProgress-bar": {
                                        borderRadius: 6,
                                        backgroundColor: "#3b82f6",
                                    },
                                }}
                            />

                            <div className="flex justify-between text-xs text-theatre-muted mt-2">
                                <span>0 %</span>
                                <span>100 %</span>
                            </div>
                        </div>
                    </section>

                    {/* Prikaz sjedala */}
                    <AdminPerformanceSeats performanceId={performanceId} />

                    {/* Popis kupaca */}
                    <AdminPerformanceBuyers
                        performanceId={performanceId}
                        search={buyerSearch}
                        setSearch={setBuyerSearch}
                        page={buyerPage}
                        setPage={setBuyerPage}
                    />
                </>
            )}
        </div>
    );
};

export default AdminPerformanceDetails;