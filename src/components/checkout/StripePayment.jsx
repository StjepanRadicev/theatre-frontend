import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaExclamationTriangle } from "react-icons/fa";
import Skeleton from "@mui/material/Skeleton";
import PaymentForm from "./PaymentForm";
import { createStripePaymentSecret } from "../../store/actions";

const stripePromise = loadStripe(
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
    {
        developerTools: {
            assistant: {
                enabled: false,
            },
        },
    }
);

const appearance = {
    theme: "night",
    variables: {
        colorPrimary: "#2563eb",
        colorBackground: "#0f172a",
        colorText: "#f8fafc",
        colorTextSecondary: "#94a3b8",
        colorDanger: "#ef4444",
        fontFamily: "Arial, sans-serif",
        borderRadius: "8px",
        spacingUnit: "4px",
    },
    rules: {
        ".Input": {
            border: "1px solid #475569",
            boxShadow: "none",
        },
        ".Input:focus": {
            border: "1px solid #2563eb",
            boxShadow: "0 0 0 1px #2563eb",
        },
        ".Label": {
            fontWeight: "500",
            color: "#cbd5e1",
        },
        ".Tab": {
            border: "1px solid #334155",
            backgroundColor: "#0f172a",
        },
        ".Tab--selected": {
            borderColor: "#2563eb",
            boxShadow: "0 0 0 1px #2563eb",
        },
    },
};

const StripePayment = () => {
    const dispatch = useDispatch();

    const { clientSecret } = useSelector((state) => state.auth);
    const { totalPrice } = useSelector((state) => state.carts);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    useEffect(() => {
        if (!clientSecret) {
            dispatch(createStripePaymentSecret(totalPrice));
        }
    }, [clientSecret, totalPrice, dispatch]);

    if (errorMessage) {
        return (
            <div className="max-w-xl mx-auto bg-theatre-surface border border-red-500/30 rounded-xl p-8 text-center">
                <FaExclamationTriangle size={32} className="text-red-400 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-theatre-text">
                    Plaćanje nije moguće pokrenuti
                </h2>
                <p className="text-sm text-theatre-muted mt-3">
                    {errorMessage}
                </p>
            </div>
        );
    }

    if (isLoading || !clientSecret) {
        return (
            <div className="max-w-xl mx-auto bg-theatre-surface border border-theatre-border rounded-xl p-6 space-y-4">
                <Skeleton variant="rounded" width="60%" height={30} sx={{ bgcolor: "#334155" }} />
                <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                <Skeleton variant="rounded" height={50} sx={{ bgcolor: "#334155" }} />
                <p className="text-sm text-theatre-muted text-center">
                    Priprema obrasca za plaćanje...
                </p>
            </div>
        );
    }

    return (
        <Elements
            key={clientSecret}
            stripe={stripePromise}
            options={{
                clientSecret,
                appearance,
                locale: "hr",
            }}
        >
            <PaymentForm
                clientSecret={clientSecret}
                totalPrice={totalPrice}
            />
        </Elements>
    );
};

export default StripePayment;