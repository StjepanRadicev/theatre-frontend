import React, { useEffect, useState } from "react";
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

import { getAdminPerformanceDetails } from "../../../store/actions";

import Loader from "../../shared/Loader";
import ErrorMessage from "../../shared/ErrorMessage";
import { fetchAdminPerformanceSeats } from "../../../store/reducers/seatReducer";
import AdminPerformanceSeats from "./AdminPerformanceSeats";

import AdminPerformanceBuyers from "./AdminPerformanceBuyers";

import {
    fetchPerformanceBuyers,
} from "../../../store/actions";


// Formatiranje cijene
const formatCurrency = (value) => {

    return Number(value ?? 0).toLocaleString("hr-HR", {
        style: "currency",
        currency: "EUR",
    });
};


// Formatiranje postotka
const formatPercentage = (value) => {

    return Number(value ?? 0).toLocaleString("hr-HR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }) + " %";
};


// Formatiranje datuma
const formatDate = (value) => {

    if (!value) return "—";

    return new Date(value).toLocaleString("hr-HR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};


// Konfiguracija statusa izvedbe
const statusConfig = {

    DRAFT: {
        label: "Nacrt",
        style: "bg-slate-100 text-slate-700",
    },

    PUBLISHED: {
        label: "Objavljeno",
        style: "bg-green-100 text-green-700",
    },

    SOLD_OUT: {
        label: "Rasprodano",
        style: "bg-amber-100 text-amber-700",
    },

    FINISHED: {
        label: "Završeno",
        style: "bg-blue-100 text-blue-700",
    },
};




// Kartica statističkog podatka
const StatisticCard = ({
    title,
    value,
    icon: Icon,
    color,
}) => {

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">

            <div className="flex items-center justify-between mb-4">

                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div
                    className={`p-3 rounded-lg ${color}`}
                >
                    <Icon size={20} />
                </div>

            </div>

            <p className="text-2xl font-bold text-slate-800">
                {value}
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

const [debouncedBuyerSearch, setDebouncedBuyerSearch] =
    useState("");

    const {
        performanceDetails,
        detailsLoading,
        detailsError,
        buyersError,
        buyersPerformanceId,
    } = useSelector((state) => state.performances);


    useEffect(() => {

    const timeout = setTimeout(() => {

        setDebouncedBuyerSearch(buyerSearch.trim());

    }, 500);

    return () => clearTimeout(timeout);

}, [buyerSearch]);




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

    }, [
        dispatch,
        performanceId,
        buyerPage,
        debouncedBuyerSearch,
    ]);

    // Dohvaćanje detalja izvedbe
   useEffect(() => {

        dispatch(
            getAdminPerformanceDetails(performanceId)
        );

        dispatch(
            fetchAdminPerformanceSeats(performanceId)
        );

    }, [dispatch, performanceId]);


    // Povratak na popis uz zadržavanje filtera
    const handleBack = () => {

        navigate(
            `/admin/performances${location.state?.returnSearch || ""}`
        );
    };


    // Ručno osvježavanje podataka
    const handleRefresh = () => {

        dispatch(
            getAdminPerformanceDetails(performanceId)
        );

        dispatch(
            fetchAdminPerformanceSeats(performanceId)
        );

        dispatch(
            fetchPerformanceBuyers({
                performanceId,
                pageNumber: buyerPage,
                pageSize: 10,
                search: debouncedBuyerSearch,
            })
        );
    };


    // Prikaz tijekom učitavanja
    if (detailsLoading) {
        return <Loader />;
    }


    // Skrivanje sadržaja u slučaju pogreške
    if (detailsError) {
        return (
            <ErrorMessage message={detailsError} />
        );
    }


    // Sprječavanje prikaza podataka prethodne izvedbe
    if (
        !performanceDetails ||
        String(
            performanceDetails.performance?.performanceId
        ) !== String(performanceId)
    ) {
        return <Loader />;
    }


    const {
        performance,
        statistics,
        duration,
    } = performanceDetails;


    const status = statusConfig[performance.status] || {

        label: performance.status || "—",

        style: "bg-gray-100 text-gray-700",
    };


    const occupancy = Math.min(
        100,
        Math.max(
            0,
            Number(statistics.occupancyPercentage) || 0
        )
    );


    if (
        String(buyersPerformanceId) === String(performanceId) &&
        [401, 403].includes(buyersError?.status)
    ) {

        return (
            <ErrorMessage message={buyersError.message} />
        );
    }

    return (

        <div className="p-6 space-y-8">


            {/* Navigacija */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
                >
                    <FaArrowLeft />

                    Povratak na izvedbe

                </button>


                <button
                    onClick={handleRefresh}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
                >
                    <FaSyncAlt size={13} />

                    Osvježi podatke

                </button>

            </div>


            {/* Naslov stranice */}

            <h1 className="text-slate-800 text-3xl text-center font-bold uppercase">

                Detalji izvedbe

            </h1>


            {/* Osnovni podaci izvedbe */}

            <section className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">

                <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8">


                    {/* Fotografija */}

                    <div className="flex justify-center items-start">

                        {performance.image &&
                        performance.image !== "default.png" ? (

                            <img
                                src={performance.image}
                                alt={performance.showName}
                                className="w-full max-h-[350px] object-contain rounded-lg"
                            />

                        ) : (

                            <div className="w-full min-h-[260px] rounded-lg bg-slate-100 flex flex-col items-center justify-center gap-3 text-slate-400">

                                <FaImage size={45} />

                                <span className="text-sm">
                                    Nema fotografije
                                </span>

                            </div>

                        )}

                    </div>


                    {/* Informacije o izvedbi */}

                    <div className="space-y-5">


                        {/* Naziv i status */}

                        <div className="flex flex-wrap items-center gap-3">

                            <h2 className="text-3xl font-bold text-slate-800">

                                {performance.showName}

                            </h2>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${status.style}`}
                            >
                                {status.label}
                            </span>

                        </div>


                        <p className="text-slate-500">

                            {performance.categoryName}

                        </p>


                        {/* Termin, dvorana i trajanje */}

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 py-4 border-y border-slate-200">


                            <div className="flex items-center gap-3">

                                <FaMapMarkerAlt className="text-slate-500" />

                                <div>

                                    <p className="text-xs text-slate-500">
                                        Dvorana
                                    </p>

                                    <p className="font-semibold text-slate-700">

                                        {performance.hallName}

                                    </p>

                                </div>

                            </div>


                            <div className="flex items-center gap-3">

                                <FaCalendarAlt className="text-slate-500" />

                                <div>

                                    <p className="text-xs text-slate-500">
                                        Termin izvedbe
                                    </p>

                                    <p className="font-semibold text-slate-700">

                                        {formatDate(
                                            performance.localDateTime
                                        )}

                                    </p>

                                </div>

                            </div>


                            <div className="flex items-center gap-3">

                                <FaClock className="text-slate-500" />

                                <div>

                                    <p className="text-xs text-slate-500">
                                        Trajanje
                                    </p>

                                    <p className="font-semibold text-slate-700">

                                        {duration != null
                                            ? `${duration} min`
                                            : "—"}

                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Cijene */}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">


                            <div>

                                <p className="text-sm text-slate-500">
                                    Redovna cijena
                                </p>

                                <p className="text-xl font-semibold text-slate-800">

                                    {formatCurrency(
                                        performance.price
                                    )}

                                </p>

                            </div>


                            <div>

                                <p className="text-sm text-slate-500">
                                    Popust
                                </p>

                                <p className="text-xl font-semibold text-slate-800">

                                    {performance.discount} %

                                </p>

                            </div>


                            <div>

                                <p className="text-sm text-slate-500">
                                    Cijena s popustom
                                </p>

                                <p className="text-xl font-semibold text-green-700">

                                    {formatCurrency(
                                        performance.specialPrice
                                    )}

                                </p>

                            </div>

                        </div>


                        {/* Opis predstave */}

                        <div className="pt-4 border-t border-slate-200">

                            <h3 className="font-semibold text-slate-800 mb-2">

                                Opis predstave

                            </h3>

                            <p className="text-sm leading-6 text-slate-600">

                                {performance.showDescription ||
                                    "Opis predstave nije dostupan."}

                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* Statistika izvedbe */}

            <section className="space-y-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Statistika izvedbe

                </h2>


                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">


                    <StatisticCard
                        title="Ukupan kapacitet"
                        value={statistics.totalSeats}
                        icon={FaChair}
                        color="bg-slate-100 text-slate-600"
                    />


                    <StatisticCard
                        title="Prodane ulaznice"
                        value={statistics.soldTickets}
                        icon={FaTicketAlt}
                        color="bg-green-100 text-green-700"
                    />


                    <StatisticCard
                        title="Dostupna sjedala"
                        value={statistics.availableSeats}
                        icon={FaChair}
                        color="bg-blue-100 text-blue-700"
                    />


                    <StatisticCard
                        title="Privremeno zauzeta sjedala"
                        value={statistics.heldSeats}
                        icon={FaClock}
                        color="bg-amber-100 text-amber-700"
                    />


                    <StatisticCard
                        title="Ostvareni prihod"
                        value={formatCurrency(
                            statistics.totalRevenue
                        )}
                        icon={FaEuroSign}
                        color="bg-green-100 text-green-700"
                    />


                    <StatisticCard
                        title="Popunjenost"
                        value={formatPercentage(
                            statistics.occupancyPercentage
                        )}
                        icon={FaChartPie}
                        color="bg-blue-100 text-blue-700"
                    />

                </div>


                {/* Grafički prikaz popunjenosti */}

                <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">

                    <div className="flex items-center justify-between mb-3">

                        <h3 className="font-semibold text-slate-700">

                            Popunjenost izvedbe

                        </h3>

                        <span className="font-semibold text-slate-700">

                            {statistics.soldTickets} / {statistics.totalSeats}

                        </span>

                    </div>


                    <LinearProgress
                        variant="determinate"
                        value={occupancy}
                        sx={{
                            height: 12,
                            borderRadius: 6,
                            backgroundColor: "#e2e8f0",

                            "& .MuiLinearProgress-bar": {
                                borderRadius: 6,
                                backgroundColor: "#2563eb",
                            },
                        }}
                    />


                    <p className="text-sm text-slate-500 mt-3">

                        Prodano {statistics.soldTickets} od{" "}
                        {statistics.totalSeats} ulaznica.

                    </p>

                </div>

            </section>

            <AdminPerformanceSeats
                performanceId={performanceId}
            />

            <AdminPerformanceBuyers
                performanceId={performanceId}
                search={buyerSearch}
                setSearch={setBuyerSearch}
                page={buyerPage}
                setPage={setBuyerPage}
            />

        </div>
    );
};

export default AdminPerformanceDetails;