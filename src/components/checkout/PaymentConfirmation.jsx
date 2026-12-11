import { useEffect, useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { FaCheckCircle, FaExclamationTriangle, FaTicketAlt, FaSpinner } from "react-icons/fa";
import toast from "react-hot-toast";
import { stripePaymentConfirmation } from "../../store/actions";

const PaymentConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const searchParams = new URLSearchParams(location.search);
    const paymentIntent = searchParams.get("payment_intent");
    const clientSecret = searchParams.get("payment_intent_client_secret");

    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    const confirmationStarted = useRef(false);

    useEffect(() => {
        if (confirmationStarted.current) return;

        if (!paymentIntent || !clientSecret) {
            setErrorMessage("Nedostaju podaci o plaćanju.");
            return;
        }

        confirmationStarted.current = true;

        const confirmOrder = async () => {
            const sendData = {
                pgName: "Stripe",
                pgPaymentId: paymentIntent,
                pgStatus: "requires_capture",
                pgResponseMessage: "Stripe payment confirmation",
            };

            try {
                const success = await dispatch(
                    stripePaymentConfirmation(
                        sendData,
                        setErrorMessage,
                        setLoading,
                        toast
                    )
                );

                if (success) {
                    setOrderSuccess(true);
                } else {
                    setErrorMessage((previous) =>
                        previous || "Nije moguće potvrditi dovršetak kupnje."
                    );
                }
            } catch (error) {
                setErrorMessage("Došlo je do pogreške pri potvrdi kupnje.");
            } finally {
                setLoading(false);
            }
        };

        confirmOrder();
    }, [paymentIntent, clientSecret, dispatch]);

    return (
        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-lg bg-theatre-surface border border-theatre-border rounded-2xl p-8 sm:p-10 text-center">
                {loading ? (
                    <div className="space-y-5">
                        <FaSpinner className="animate-spin text-blue-400 mx-auto" size={48} />
                        <h1 className="text-xl font-semibold">
                            Potvrđivanje kupnje
                        </h1>
                        <p className="text-sm text-theatre-muted">
                            Molimo pričekajte dok se obradi vaše plaćanje.
                        </p>
                    </div>
                ) : orderSuccess ? (
                    <>
                        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaCheckCircle className="text-green-400" size={56} />
                        </div>

                        <h1 className="text-2xl font-bold mb-4">
                            Kupnja uspješno dovršena!
                        </h1>

                        <p className="text-sm leading-relaxed text-theatre-muted">
                            Hvala na kupnji. Svoje ulaznice možete pregledati
                            i preuzeti u odjeljku Moje kupnje.
                        </p>

                        <div className="flex flex-col gap-3 mt-8">
                            <Link
                                to="/my-orders"
                                className="flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3 font-semibold text-sm"
                            >
                                <FaTicketAlt size={18} />
                                Moje kupnje
                            </Link>

                            <Link
                                to="/"
                                className="border border-slate-600 hover:bg-theatre-hover rounded-lg py-3 font-medium text-sm"
                            >
                                Povratak na naslovnicu
                            </Link>
                        </div>
                    </>
                ) : errorMessage ? (
                    <>
                        <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaExclamationTriangle className="text-red-400" size={44} />
                        </div>

                        <h1 className="text-2xl font-bold mb-4">
                            Kupnja nije potvrđena
                        </h1>

                        <p className="text-sm text-theatre-muted leading-relaxed">
                            {errorMessage}
                        </p>

                        <p className="mt-4 text-sm text-theatre-muted">
                            Prije ponovnog plaćanja provjerite svoje kupnje
                            i status transakcije.
                        </p>

                        <div className="flex flex-col gap-3 mt-8">
                            <Link
                                to="/my-orders"
                                className="bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3 text-sm font-semibold"
                            >
                                Moje kupnje
                            </Link>

                            <button
                                type="button"
                                onClick={() => navigate("/cart", { replace: true })}
                                className="border border-slate-600 hover:bg-theatre-hover rounded-lg py-3 text-sm"
                            >
                                Povratak u košaricu
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="space-y-4">
                        <FaSpinner className="animate-spin text-blue-400 mx-auto" size={48} />
                        <p className="text-theatre-muted">
                            Potvrđivanje vaše kupnje...
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
};

export default PaymentConfirmation;