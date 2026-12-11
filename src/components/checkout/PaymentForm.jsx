import { useState } from "react";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import Skeleton from "@mui/material/Skeleton";
import { FaCreditCard, FaLock, FaShieldAlt } from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";

const PaymentForm = ({ clientSecret, totalPrice }) => {
    const stripe = useStripe();
    const elements = useElements();

    const [errorMessage, setErrorMessage] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!stripe || !elements || !clientSecret || isProcessing) return;

        setIsProcessing(true);
        setErrorMessage("");

        try {
            const { error: submitError } = await elements.submit();

            if (submitError) {
                setErrorMessage(submitError.message);
                setIsProcessing(false);
                return;
            }

            const { error } = await stripe.confirmPayment({
                elements,
                clientSecret,
                confirmParams: {
                    return_url: `${import.meta.env.VITE_FRONTEND_URL}/order-confirm`,
                },
            });

            if (error) {
                setErrorMessage(error.message);
                setIsProcessing(false);
            }
        } catch (error) {
            setErrorMessage(
                "Nije moguće potvrditi rezultat plaćanja. Provjerite status kupnje prije ponovnog pokušaja."
            );
            setIsProcessing(false);
        }
    };

    const isLoading = !clientSecret || !stripe || !elements;

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto bg-theatre-surface border border-theatre-border rounded-xl p-5 sm:p-8"
        >
            <div className="flex items-center gap-3 border-b border-theatre-border pb-5 mb-6">
                <FaCreditCard className="text-blue-400" size={24} />
                <h2 className="text-xl font-semibold">
                    Podaci o plaćanju
                </h2>
            </div>

            {isLoading ? (
                <div className="space-y-3">
                    <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                    <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                    <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                </div>
            ) : (
                <>
                    <PaymentElement options={{ layout: "tabs" }} />

                    {errorMessage && (
                        <div
                            role="alert"
                            className="mt-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm"
                        >
                            {errorMessage}
                        </div>
                    )}

                    <div className="flex items-center justify-between gap-4 bg-theatre-bg border border-theatre-border rounded-lg p-4 mt-6">
                        <span className="text-sm text-theatre-muted">
                            Ukupno za plaćanje
                        </span>
                        <span className="text-xl font-bold">
                            {formatPrice(totalPrice)}
                        </span>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || isProcessing}
                        className="w-full mt-5 flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FaLock size={15} />
                        {isProcessing
                            ? "Plaćanje u tijeku..."
                            : `Plati ${formatPrice(totalPrice)}`}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-theatre-muted mt-5">
                        <FaShieldAlt size={16} />
                        Plaćanje putem Stripea
                    </div>
                </>
            )}
        </form>
    );
};

export default PaymentForm;