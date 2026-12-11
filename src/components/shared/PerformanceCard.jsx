import { useState } from "react";

import {
    FaTicketAlt,
    FaArrowRight,
    FaImage,
} from "react-icons/fa";

import CustomDateInput from "../../utils/DateDisplay";
import PerformanceViewModal from "./PerformanceViewModal";
import SeatSelection from "../seat/SeatSelection";

import { formatPrice } from "../../utils/formatPrice";


const PerformanceCard = ({
    performanceId,
    showName,
    categoryName,
    image,
    showDescription,
    availableSeats,
    price,
    discount,
    specialPrice,
    localDateTime,
    status,
}) => {

    const [
        openPerformanceViewModal,
        setOpenPerformanceViewModal
    ] = useState(false);

    const [showSeats, setShowSeats] = useState(false);


    // Dostupnost izvedbe

    const isSoldOut = status === "SOLD_OUT";

    const isAvailable =
        Number(availableSeats) > 0 &&
        !isSoldOut;


    // Cijena i popust

    const hasDiscount =
        Number(discount) > 0 &&
        specialPrice != null &&
        Number(specialPrice) < Number(price);

    const finalPrice = hasDiscount
        ? specialPrice
        : price;


    // Podaci za modal detalja izvedbe

    const performance = {
        id: performanceId,
        performanceId,
        showName,
        categoryName,
        image,
        showDescription,
        availableSeats,
        price,
        discount,
        specialPrice,
        localDateTime,
        status,
    };


    const handlePerformanceView = () => {
        setOpenPerformanceViewModal(true);
    };


    return (

        <article className="bg-theatre-surface
                            border border-theatre-border
                            rounded-xl overflow-hidden
                            font-montserrat
                            transition-colors duration-200
                            hover:border-blue-500/40">

            <div className="grid grid-cols-1
                            sm:grid-cols-6
                            lg:grid-cols-12
                            gap-5 p-5 items-center">


                {/* DATUM IZVEDBE */}

                <div className="col-span-1 sm:col-span-2
                                lg:col-span-2
                                flex items-center justify-center
                                lg:border-r lg:border-theatre-border
                                py-4">
                    <CustomDateInput
                        value={localDateTime}
                    />
                </div>


                {/* SLIKA IZVEDBE */}

                <button
                    type="button"
                    onClick={handlePerformanceView}
                    aria-label={`Detalji izvedbe ${showName}`}
                    className="col-span-1 sm:col-span-4
                               lg:col-span-3
                               w-full h-[220px]
                               flex items-center justify-center
                               overflow-hidden rounded-lg
                               cursor-pointer group"
                >

                    {image ? (
                        <img
                            src={image}
                            alt={showName}
                            loading="lazy"
                            className="max-w-full max-h-full
                                       w-auto h-auto object-contain
                                       rounded-lg
                                       transition-transform duration-300
                                       group-hover:scale-105"
                        />
                    ) : (

                        <div className="w-full h-full rounded-lg
                                        bg-theatre-bg flex
                                        items-center justify-center">
                            <FaImage
                                size={40}
                                className="text-theatre-muted"
                            />
                        </div>
                    )}
                </button>


                {/* NAZIV I OPIS */}

                <div className="col-span-1 sm:col-span-4
                                lg:col-span-5
                                min-w-0 flex flex-col
                                justify-center gap-3
                                px-2 py-4">
                    {/* Kategorija */}

                    {categoryName && (
                        <div>
                            <span className="inline-block
                                             bg-purple-500/10
                                             border border-purple-500/20
                                             text-purple-300
                                             text-xs font-medium
                                             rounded-md px-3 py-1">
                                {categoryName}
                            </span>
                        </div>
                    )}


                    {/* Naziv predstave */}

                    <h2 className="text-xl sm:text-2xl
                                   lg:text-3xl font-bold
                                   text-theatre-text leading-tight
                                   wrap-break-word">
                        <button
                            type="button"
                            onClick={handlePerformanceView}
                            className="text-left hover:text-blue-400
                                       transition-colors
                                       cursor-pointer"
                        >
                            {showName}
                        </button>
                    </h2>


                    {/* Opis */}

                    <p className="text-theatre-muted
                                  text-sm leading-relaxed
                                  line-clamp-3">
                        {showDescription ||
                            "Opis predstave trenutačno nije dostupan."}
                    </p>


                    {/* Detalji izvedbe */}

                    <button
                        type="button"
                        onClick={handlePerformanceView}
                        className="flex items-center gap-2
                                   text-sm font-medium
                                   text-blue-400
                                   hover:text-blue-300
                                   transition-colors
                                   cursor-pointer w-fit mt-1"
                    >
                        Detalji izvedbe

                        <FaArrowRight size={12} />
                    </button>
                </div>


                {/* CIJENA I KUPNJA */}

                <div className="col-span-1 sm:col-span-2
                                lg:col-span-2
                                flex flex-col items-center
                                justify-center gap-4 py-4
                                lg:border-l lg:border-theatre-border">

                    <div className="flex flex-col items-center gap-1">
                        <span className="text-xs text-theatre-muted">
                            Cijena ulaznice
                        </span>

                        {hasDiscount && (
                            <span className="text-sm
                                             text-theatre-muted
                                             line-through">
                                {formatPrice(
                                    Number(price).toFixed(2)
                                )}
                            </span>
                        )}

                        <span className="text-2xl font-bold
                                         text-theatre-text">
                            {formatPrice(
                                Number(finalPrice).toFixed(2)
                            )}
                        </span>


                        {hasDiscount && (
                            <span className="text-xs font-semibold
                                             text-green-400
                                             bg-green-500/10
                                             px-2 py-1 rounded">

                                -{discount}%
                            </span>
                        )}
                    </div>


                    {/* Gumb za kupnju */}

                    <button
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setShowSeats(true)}
                        className={`
                            w-full max-w-[190px]
                            flex items-center justify-center gap-2
                            rounded-lg px-3 py-3
                            text-sm font-semibold
                            transition-colors duration-200
                            ${
                                isAvailable
                                    ? "bg-theatre-primary hover:bg-theatre-primary-hover text-white cursor-pointer"
                                    : "bg-theatre-hover text-theatre-muted cursor-not-allowed"
                            }
                        `}

                    >

                        <FaTicketAlt size={16} />

                        {isAvailable
                            ? "Kupi ulaznicu"
                            : isSoldOut
                                ? "Rasprodano"
                                : "Nedostupno"}

                    </button>

                </div>

            </div>


            {/* MODAL DETALJA IZVEDBE */}

            <PerformanceViewModal
                open={openPerformanceViewModal}
                setOpen={setOpenPerformanceViewModal}
                performance={performance}
                isAvailable={isAvailable}
            />


            {/* MODAL ODABIRA SJEDALA */}

            {showSeats && (
                <SeatSelection
                    performanceId={performanceId}
                    onClose={() => setShowSeats(false)}
                />
            )}
        </article>
    );
};

export default PerformanceCard;