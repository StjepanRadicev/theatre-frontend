import { useState } from "react";
import { MdArrowBack, MdShoppingCart, MdArrowForward, MdInfoOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import ItemContent from "./ItemContent";
import CartEmpty from "./CartEmpty";
import { formatPrice } from "../../utils/formatPrice";
import toast from "react-hot-toast";
import api from "../../api/api";

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cart } = useSelector((state) => state.carts);
    const { user } = useSelector((state) => state.auth);

    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const totalPrice = (cart ?? []).reduce(
        (total, item) => total + Number(item.price || 0),
        0
    );

    const handleCheckout = async () => {
        if (!cart?.length || isCheckingOut) return;

        if (!user) {
            navigate("/login");
            return;
        }

        setIsCheckingOut(true);

        try {
            await api.get("/auth/user");

            dispatch({ type: "LOCK_CART" });
            localStorage.setItem("checkoutActive", "true");

            navigate("/checkout");
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                "Trenutačno nije moguće pristupiti naplati."
            );
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (!cart?.length) return <CartEmpty />;

    return (
        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">
            <div className="max-w-[1600px] mx-auto lg:px-14 sm:px-8 px-4 py-10">
                {/* Zaglavlje */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="border-l-4 border-theatre-primary pl-4">
                        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-bold">
                            <MdShoppingCart className="text-blue-400" />
                            Vaša košarica
                        </h1>
                        <p className="text-theatre-muted text-sm mt-3">
                            Pregled odabranih ulaznica
                        </p>
                    </div>

                    <span className="bg-theatre-surface border border-theatre-border rounded-lg px-4 py-2 text-sm text-theatre-muted">
                        Broj ulaznica: {cart.length}
                    </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
                    {/* Stavke košarice */}
                    <section className="xl:col-span-2 space-y-4 min-w-0">
                        {cart.map((item) => (
                            <ItemContent
                                key={item.performanceSeatId}
                                {...item}
                                disabled={isCheckingOut}
                            />
                        ))}

                        <Link
                            to="/performances"
                            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors mt-4"
                        >
                            <MdArrowBack size={20} />
                            Nastavi kupnju
                        </Link>
                    </section>

                    {/* Sažetak kupnje */}
                    <aside className="bg-theatre-surface border border-theatre-border rounded-xl p-6 xl:sticky xl:top-24">
                        <h2 className="text-xl font-semibold mb-6">
                            Sažetak kupnje
                        </h2>

                        <div className="flex justify-between items-center text-sm pb-5 border-b border-theatre-border">
                            <span className="text-theatre-muted">
                                Broj ulaznica
                            </span>
                            <span className="font-semibold">
                                {cart.length}
                            </span>
                        </div>

                        <div className="py-6">
                            <p className="text-sm text-theatre-muted mb-2">
                                Ukupna cijena
                            </p>
                            <p className="text-3xl font-bold">
                                {formatPrice(totalPrice)}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleCheckout}
                            disabled={isCheckingOut}
                            className="w-full flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 px-4 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isCheckingOut ? (
                                "Provjera korisničkog računa..."
                            ) : (
                                <>
                                    Na naplatu
                                    <MdArrowForward size={20} />
                                </>
                            )}
                        </button>

                        
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default Cart;