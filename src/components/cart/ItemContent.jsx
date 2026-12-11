import { HiOutlineTrash } from "react-icons/hi";
import { FaCalendarAlt, FaImage, FaMapMarkerAlt } from "react-icons/fa";
import { removeFromCart } from "../../store/actions";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { formatPrice } from "../../utils/formatPrice";

const ItemContent = ({
    id,
    performanceSeatId,
    performanceId,
    rowLabel,
    seatNumber,
    price,
    section,
    performanceName,
    hallName,
    status,
    image,
    cartId,
    time,
    disabled = false,
}) => {
    const dispatch = useDispatch();

    const removeItemFromCart = () => {
        dispatch(removeFromCart({
            id,
            performanceSeatId,
            performanceId,
            rowLabel,
            seatNumber,
            price,
            section,
            performanceName,
            hallName,
            status,
            image,
            cartId,
            time,
        }, toast));
    };

    const date = time ? new Date(time) : null;

    const formattedDate = date && !Number.isNaN(date.getTime())
        ? date.toLocaleString("hr-HR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
        : "Termin nije dostupan";

    return (
        <article className="bg-theatre-surface border border-theatre-border rounded-xl p-4 sm:p-5 hover:border-blue-500/30 transition-colors">
            <div className="grid grid-cols-[90px_minmax(0,1fr)] sm:grid-cols-[120px_minmax(0,1fr)_auto] gap-4 sm:gap-6 items-center">
                {/* Slika predstave */}
                <div className="w-full h-[130px] sm:h-[150px] flex items-center justify-center overflow-hidden rounded-lg">
                    {image ? (
                        <img
                            src={image}
                            alt={performanceName}
                            loading="lazy"
                            className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                        />
                    ) : (
                        <div className="w-full h-full bg-theatre-bg rounded-lg flex items-center justify-center">
                            <FaImage size={28} className="text-theatre-muted" />
                        </div>
                    )}
                </div>

                {/* Informacije o ulaznici */}
                <div className="min-w-0 space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold text-theatre-text wrap-break-word">
                        {performanceName}
                    </h2>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-theatre-muted">
                        <FaCalendarAlt className="text-blue-400 shrink-0" />
                        {formattedDate}
                    </div>

                    {hallName && (
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-theatre-muted">
                            <FaMapMarkerAlt className="text-blue-400 shrink-0" />
                            {hallName}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-theatre-bg border border-theatre-border text-sm px-3 py-1.5 rounded-md">
                            Red {rowLabel}
                        </span>
                        <span className="bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm px-3 py-1.5 rounded-md">
                            Sjedalo {seatNumber}
                        </span>
                    </div>
                </div>

                {/* Cijena i uklanjanje */}
                <div className="col-span-2 sm:col-span-1 flex sm:flex-col items-center sm:items-end justify-between gap-4 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-theatre-border sm:pl-5">
                    <div className="sm:text-right">
                        <p className="text-xs text-theatre-muted mb-1">
                            Cijena ulaznice
                        </p>
                        <p className="text-xl sm:text-2xl font-bold text-theatre-text">
                            {formatPrice(price)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={removeItemFromCart}
                        disabled={disabled}
                        aria-label={`Ukloni ulaznicu za ${performanceName}, red ${rowLabel}, sjedalo ${seatNumber}`}
                        className="flex items-center justify-center gap-2 border border-red-500/40 text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <HiOutlineTrash size={18} />
                        Ukloni
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ItemContent;