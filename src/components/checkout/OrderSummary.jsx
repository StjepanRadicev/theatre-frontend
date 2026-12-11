import { FaCalendarAlt, FaMapMarkerAlt, FaCreditCard, FaImage } from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";

const OrderSummary = ({ totalPrice, cart, paymentMethod }) => {
    const formatDate = (value) => {
        const date = value ? new Date(value) : null;

        if (!date || Number.isNaN(date.getTime())) {
            return "Termin nije dostupan";
        }

        return date.toLocaleString("hr-HR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Stavke narudžbe */}
            <section className="lg:col-span-2 bg-theatre-surface border border-theatre-border rounded-xl p-5 sm:p-6">
                <h2 className="text-xl font-semibold mb-5">
                    Odabrane ulaznice
                </h2>

                <div className="divide-y divide-theatre-border">
                    {cart?.map((item) => (
                        <article
                            key={item.performanceSeatId}
                            className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-5"
                        >
                            {/* Slika */}
                            <div className="w-20 h-28 shrink-0 flex items-center justify-center">
                                {item.image ? (
                                    <img
                                        src={
                                            item.image.startsWith("http")
                                                ? item.image
                                                : `${import.meta.env.VITE_BACK_END_URL}/images/${item.image}`
                                        }
                                        alt={item.performanceName}
                                        className="max-w-full max-h-full object-contain rounded-lg"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-theatre-bg rounded-lg flex items-center justify-center">
                                        <FaImage className="text-theatre-muted" size={24} />
                                    </div>
                                )}
                            </div>

                            {/* Informacije */}
                            <div className="flex-1 min-w-0 space-y-2">
                                <h3 className="text-base sm:text-lg font-bold wrap-break-word">
                                    {item.performanceName}
                                </h3>

                                <div className="flex items-center gap-2 text-xs sm:text-sm text-theatre-muted">
                                    <FaCalendarAlt className="text-blue-400 shrink-0" />
                                    {formatDate(item.localDateTime ?? item.time)}
                                </div>

                                {item.hallName && (
                                    <div className="flex items-center gap-2 text-xs sm:text-sm text-theatre-muted">
                                        <FaMapMarkerAlt className="text-blue-400 shrink-0" />
                                        {item.hallName}
                                    </div>
                                )}

                                <div className="flex flex-wrap gap-2 pt-1">
                                    <span className="bg-theatre-bg border border-theatre-border rounded-md px-3 py-1 text-xs">
                                        Red {item.rowLabel}
                                    </span>
                                    <span className="bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-md px-3 py-1 text-xs">
                                        Sjedalo {item.seatNumber}
                                    </span>
                                </div>
                            </div>

                            {/* Cijena */}
                            <div className="w-full sm:w-auto text-right">
                                <span className="text-lg font-bold whitespace-nowrap">
                                    {formatPrice(item.price)}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Sažetak */}
            <aside className="bg-theatre-surface border border-theatre-border rounded-xl p-6 lg:sticky lg:top-24">
                <h2 className="text-xl font-semibold mb-6">
                    Sažetak narudžbe
                </h2>

                <div className="flex justify-between text-sm pb-5 border-b border-theatre-border">
                    <span className="text-theatre-muted">Broj ulaznica</span>
                    <span className="font-semibold">{cart?.length ?? 0}</span>
                </div>

                <div className="py-5 border-b border-theatre-border">
                    <p className="text-sm text-theatre-muted mb-2">
                        Način plaćanja
                    </p>
                    <div className="flex items-center gap-3">
                        <FaCreditCard className="text-blue-400" size={22} />
                        <span className="font-semibold">
                            {paymentMethod}
                        </span>
                    </div>
                </div>

                <div className="pt-6">
                    <p className="text-sm text-theatre-muted mb-2">
                        Ukupno za plaćanje
                    </p>
                    <p className="text-3xl font-bold">
                        {totalPrice != null ? formatPrice(totalPrice) : "—"}
                    </p>
                </div>
            </aside>
        </div>
    );
};

export default OrderSummary;