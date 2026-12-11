import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import {
    FaTicketAlt,
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaImage,
} from "react-icons/fa";

import SeatSelection from "../seat/SeatSelection";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";


const HeroBanner = ({ performances = [] }) => {

    const swiperRef = useRef(null);

    const [selectedPerformanceId, setSelectedPerformanceId] =
        useState(null);

    const slides = (performances ?? []).slice(0, 3);


    const isAvailable = (availableSeats) => {
        return Number(availableSeats) > 0;
    };


    const formatDate = (dateTime) => {

        if (!dateTime) return "—";

        return new Date(dateTime).toLocaleDateString("hr-HR", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };


    const formatTime = (dateTime) => {

        if (!dateTime) return "—";

        return new Date(dateTime).toLocaleTimeString("hr-HR", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };


    const formatPrice = (price) => {

        return Number(price).toLocaleString("hr-HR", {
            style: "currency",
            currency: "EUR",
        });
    };


    // Zaustavljanje slajdova tijekom odabira sjedala

    useEffect(() => {

        const swiper = swiperRef.current;

        if (!swiper || swiper.destroyed || !swiper.autoplay) {
            return;
        }

        if (selectedPerformanceId !== null || slides.length <= 1) {

            swiper.autoplay.stop();

        } else {

            swiper.autoplay.start();
        }

    }, [selectedPerformanceId, slides.length]);


    if (!slides.length) {
        return null;
    }


    return (

        <div className="w-full font-montserrat">

            <Swiper

                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}

                modules={[Pagination, Navigation, Autoplay]}

                slidesPerView={1}

                grabCursor={slides.length > 1}

                navigation={slides.length > 1}

                pagination={
                    slides.length > 1
                        ? { clickable: true }
                        : false
                }

                autoplay={
                    slides.length > 1
                        ? {
                            delay: 6000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }
                        : false
                }

                speed={600}

                className="hero-swiper rounded-2xl border border-theatre-border"

            >

                {slides.map((item) => {

                    const available =
                        isAvailable(item.availableSeats);

                    const price =
                        item.specialPrice ?? item.price;

                    return (

                        <SwiperSlide key={item.performanceId}>

                            <div className="relative overflow-hidden bg-theatre-surface">


                                {/* Dekorativni efekt */}

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none bg-linear-to-br from-blue-950/40 via-transparent to-purple-900/20"
                                />


                                <div className="relative grid grid-cols-1 md:grid-cols-2 items-center min-h-[440px]">


                                    {/* INFORMACIJE O IZVEDBI */}

                                    <div className="order-2 md:order-1 px-8 sm:px-12 lg:px-16 py-10 space-y-5">


                                        <span className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs tracking-widest font-semibold px-3 py-1.5 rounded-md">

                                            ISTAKNUTA IZVEDBA

                                        </span>


                                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-theatre-text leading-tight">

                                            {item.showName}

                                        </h2>


                                        {/* Datum, vrijeme i dvorana */}

                                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-300">

                                            <span className="flex items-center gap-2">

                                                <FaCalendarAlt className="text-blue-400" />

                                                {formatDate(
                                                    item.localDateTime
                                                )}

                                            </span>


                                            <span className="flex items-center gap-2">

                                                <FaClock className="text-blue-400" />

                                                {formatTime(
                                                    item.localDateTime
                                                )}

                                            </span>


                                            {item.hallName && (

                                                <span className="flex items-center gap-2">

                                                    <FaMapMarkerAlt className="text-blue-400" />

                                                    {item.hallName}

                                                </span>

                                            )}

                                        </div>


                                        {/* Opis predstave */}

                                        <p className="text-theatre-muted text-sm sm:text-base leading-relaxed line-clamp-3 max-w-xl">

                                            {item.showDescription ||
                                                item.description}

                                        </p>


                                        {/* Cijena */}

                                        {price != null && (

                                            <div>

                                                <p className="text-xs text-theatre-muted mb-1">

                                                    Cijena ulaznice

                                                </p>

                                                <div className="flex items-center gap-3">

                                                    <span className="text-3xl font-bold text-theatre-text">

                                                        {formatPrice(price)}

                                                    </span>

                                                    {item.price != null &&
                                                        Number(price) < Number(item.price) && (

                                                        <span className="text-theatre-muted line-through text-lg">

                                                            {formatPrice(
                                                                item.price
                                                            )}

                                                        </span>

                                                    )}

                                                </div>

                                            </div>

                                        )}


                                        {/* Kupnja ulaznica */}

                                        <button

                                            type="button"

                                            disabled={!available}

                                            onClick={() =>
                                                setSelectedPerformanceId(
                                                    item.performanceId
                                                )
                                            }

                                            className={`
                                                flex items-center justify-center gap-3
                                                px-6 py-3.5 rounded-lg
                                                font-semibold text-sm
                                                transition-colors duration-200

                                                ${available
                                                    ? "bg-theatre-primary hover:bg-theatre-primary-hover text-white cursor-pointer"
                                                    : "bg-theatre-hover text-theatre-muted cursor-not-allowed"
                                                }
                                            `}

                                        >

                                            <FaTicketAlt size={18} />

                                            {available
                                                ? "Kupi ulaznicu"
                                                : "Trenutačno nedostupno"}

                                        </button>

                                    </div>


                                    {/* SLIKA IZVEDBE */}

                                    <div className="order-1 md:order-2 p-6 sm:p-8 lg:p-10">

                                        <div className="relative w-full h-[230px] sm:h-[300px] md:h-[370px] flex items-center justify-center">

                                            {item.image ? (

                                                <img

                                                    src={item.image}

                                                    alt={item.showName}

                                                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-xl"

                                                />

                                            ) : (

                                                <div className="w-full h-full rounded-xl bg-theatre-bg flex items-center justify-center">

                                                    <FaImage
                                                        size={48}
                                                        className="text-theatre-muted"
                                                    />

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </SwiperSlide>
                    );
                })}

            </Swiper>


            {/* Odabir sjedala */}

            {selectedPerformanceId !== null && (

                <SeatSelection

                    performanceId={selectedPerformanceId}

                    onClose={() =>
                        setSelectedPerformanceId(null)
                    }

                />

            )}

        </div>
    );
};

export default HeroBanner;