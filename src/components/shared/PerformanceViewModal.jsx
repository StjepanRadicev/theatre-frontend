import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
    Button,
} from "@headlessui/react";

import {
    FaCalendarAlt,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaImage,
} from "react-icons/fa";

import { MdClose } from "react-icons/md";
import { formatPrice } from "../../utils/formatPrice";


export default function PerformanceViewModal({
    open,
    setOpen,
    performance,
    isAvailable,
}) {

    if (!performance) return null;

    const {
        showName,
        categoryName,
        image,
        showDescription,
        price,
        discount,
        specialPrice,
        localDateTime,
        status,
    } = performance;


    // Cijena i popust

    const hasDiscount =
        Number(discount) > 0 &&
        specialPrice != null &&
        Number(specialPrice) < Number(price);

    const finalPrice = hasDiscount
        ? specialPrice
        : price;


    // Datum i vrijeme

    const date = localDateTime
        ? new Date(localDateTime)
        : null;

    const hasValidDate =
        date !== null &&
        !Number.isNaN(date.getTime());

    const formattedDate = hasValidDate
        ? date.toLocaleDateString("hr-HR", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : null;

    const formattedTime = hasValidDate
        ? date.toLocaleTimeString("hr-HR", {
            hour: "2-digit",
            minute: "2-digit",
        })
        : null;


    return (

        <Dialog
            open={open}
            onClose={setOpen}
            className="relative z-[60] font-montserrat"
        >

            {/* Pozadina modala */}

            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/75
                           backdrop-blur-sm
                           transition-opacity duration-300
                           data-closed:opacity-0"
            />


            <div className="fixed inset-0 overflow-y-auto">

                <div className="flex min-h-full items-center
                                justify-center p-4">

                    <DialogPanel

                        transition

                        className="w-full max-w-3xl
                                   bg-theatre-surface
                                   border border-theatre-border
                                   rounded-2xl shadow-2xl
                                   text-theatre-text
                                   transition duration-300 ease-out
                                   data-closed:scale-95
                                   data-closed:opacity-0"

                    >


                        {/* Zaglavlje modala */}

                        <div className="flex items-center
                                        justify-between
                                        border-b border-theatre-border
                                        px-6 py-4">

                            <span className="text-xs font-semibold
                                             tracking-widest
                                             text-blue-400">

                                DETALJI IZVEDBE

                            </span>

                            <button

                                type="button"

                                aria-label="Zatvori detalje izvedbe"

                                onClick={() => setOpen(false)}

                                className="p-2 rounded-lg
                                           text-theatre-muted
                                           hover:text-white
                                           hover:bg-theatre-hover
                                           transition-colors
                                           cursor-pointer"

                            >

                                <MdClose size={24} />

                            </button>

                        </div>


                        <div className="p-6">


                            {/* Slika i informacije */}

                            <div className="grid grid-cols-1
                                            sm:grid-cols-2
                                            gap-6 items-center">


                                {/* Slika */}

                                <div className="h-[280px] sm:h-[340px]
                                                flex items-center
                                                justify-center
                                                overflow-hidden rounded-xl">

                                    {image ? (

                                        <img
                                            src={image}
                                            alt={showName}
                                            className="max-w-full
                                                       max-h-full
                                                       w-auto h-auto
                                                       object-contain
                                                       rounded-xl"
                                        />

                                    ) : (

                                        <div className="w-full h-full
                                                        bg-theatre-bg
                                                        rounded-xl
                                                        flex items-center
                                                        justify-center">

                                            <FaImage
                                                size={48}
                                                className="text-theatre-muted"
                                            />

                                        </div>

                                    )}

                                </div>


                                {/* Informacije */}

                                <div className="space-y-5 min-w-0">


                                    {categoryName && (

                                        <span className="inline-block
                                                         bg-purple-500/10
                                                         border border-purple-500/20
                                                         text-purple-300
                                                         rounded-md
                                                         px-3 py-1
                                                         text-xs font-medium">

                                            {categoryName}

                                        </span>

                                    )}


                                    <DialogTitle
                                        as="h2"
                                        className="text-2xl sm:text-3xl
                                                   font-bold leading-tight
                                                   wrap-break-word"
                                    >

                                        {showName}

                                    </DialogTitle>


                                    {/* Termin izvedbe */}

                                    {hasValidDate && (

                                        <div className="space-y-3
                                                        text-sm text-slate-300">

                                            <div className="flex items-center gap-3">

                                                <FaCalendarAlt className="text-blue-400" />

                                                {formattedDate}

                                            </div>

                                            <div className="flex items-center gap-3">

                                                <FaClock className="text-blue-400" />

                                                {formattedTime}

                                            </div>

                                        </div>

                                    )}


                                    {/* Dostupnost */}

                                    {isAvailable ? (

                                        <div className="flex items-center
                                                        gap-2 text-green-400
                                                        text-sm font-medium">

                                            <FaCheckCircle />

                                            Dostupna sjedala

                                        </div>

                                    ) : (

                                        <div className="flex items-center
                                                        gap-2 text-theatre-muted
                                                        text-sm font-medium">

                                            <FaTimesCircle />

                                            {status === "SOLD_OUT"
                                                ? "Rasprodano"
                                                : "Trenutačno nedostupno"}

                                        </div>

                                    )}


                                    {/* Cijena */}

                                    <div className="border-t
                                                    border-theatre-border
                                                    pt-5">

                                        <p className="text-xs
                                                      text-theatre-muted
                                                      mb-2">

                                            Cijena ulaznice

                                        </p>


                                        <div className="flex flex-wrap
                                                        items-center gap-3">

                                            <span className="text-3xl font-bold">

                                                {finalPrice != null
                                                    ? formatPrice(
                                                        Number(finalPrice).toFixed(2)
                                                    )
                                                    : "—"}

                                            </span>


                                            {hasDiscount && (

                                                <span className="text-lg
                                                                 text-theatre-muted
                                                                 line-through">

                                                    {formatPrice(
                                                        Number(price).toFixed(2)
                                                    )}

                                                </span>

                                            )}

                                        </div>


                                        {hasDiscount && (

                                            <span className="inline-block
                                                             mt-3 px-2 py-1
                                                             rounded-md
                                                             bg-green-500/10
                                                             text-green-400
                                                             text-sm font-medium">

                                                Popust {discount}%

                                            </span>

                                        )}

                                    </div>

                                </div>

                            </div>


                            {/* Opis predstave */}

                            <div className="mt-8 pt-6
                                            border-t border-theatre-border">

                                <h3 className="text-xl font-semibold mb-3">

                                    O predstavi

                                </h3>

                                <p className="text-slate-300
                                              text-sm sm:text-base
                                              leading-relaxed
                                              whitespace-pre-line
                                              wrap-break-word">

                                    {showDescription ||
                                        "Opis predstave trenutačno nije dostupan."}

                                </p>

                            </div>

                        </div>


                        {/* Podnožje modala */}

                        <div className="flex justify-end
                                        px-6 py-4
                                        border-t border-theatre-border">

                            <Button

                                type="button"

                                onClick={() => setOpen(false)}

                                className="px-6 py-2.5
                                           rounded-lg
                                           border border-slate-600
                                           text-theatre-text
                                           hover:bg-theatre-hover
                                           text-sm font-medium
                                           transition-colors
                                           cursor-pointer"

                            >

                                Zatvori

                            </Button>

                        </div>

                    </DialogPanel>

                </div>

            </div>

        </Dialog>
    );
}