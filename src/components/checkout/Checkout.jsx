import { useEffect, useRef, useState } from "react";
import { Stepper, Step, StepLabel } from "@mui/material";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { FaClock, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { cancelCheckout, createUserCart, getUserCart } from "../../store/actions";
import toast from "react-hot-toast";
import Skeleton from "../shared/Skeleton";
import ErrorPage from "../shared/ErrorPage";
import OrderSummary from "./OrderSummary";
import StripePayment from "./StripePayment";

const steps = ["Sažetak narudžbe", "Plaćanje"];

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading, errorMessage } = useSelector((state) => state.errors);
    const { cart, cartId, totalPrice } = useSelector((state) => state.carts);

    const [activeStep, setActiveStep] = useState(0);
    const [openCancelDialog, setOpenCancelDialog] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(null);

    const expiryHandled = useRef(false);
    const reservationRequestStarted = useRef(false);

    const heldUntil = cart
        ?.filter((seat) => seat.status === "HELD" && seat.heldUntil)
        .map((seat) => new Date(`${seat.heldUntil}Z`).getTime())
        .filter((time) => Number.isFinite(time))
        .sort((a, b) => a - b)[0];

    // Odbrojavanje vremena za naplatu
    useEffect(() => {
        if (!heldUntil) return;

        const updateTimer = () => {
            const remaining = Math.max(
                0,
                Math.ceil((heldUntil - Date.now()) / 1000) - 60
            );

            setSecondsLeft(remaining);
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, [heldUntil]);

    const handleBack = () => {
        setActiveStep((prevStep) => Math.max(0, prevStep - 1));
    };

    const handleNext = () => {
        setActiveStep((prevStep) => Math.min(steps.length - 1, prevStep + 1));
    };

    // Ručni prekid naplate
    const handleCancelCheckout = async () => {
        if (isCancelling) return;

        setIsCancelling(true);

        try {
            const success = await dispatch(cancelCheckout());

            if (!success) {
                toast.error("Prekid naplate nije uspio.");
                return;
            }

            setOpenCancelDialog(false);
            toast.success("Naplata je uspješno prekinuta.");
            navigate("/cart", { replace: true });
        } finally {
            setIsCancelling(false);
        }
    };

    // Automatski prekid nakon isteka vremena
    useEffect(() => {
        if (secondsLeft === null || secondsLeft > 0) return;
        if (expiryHandled.current) return;

        expiryHandled.current = true;

        const cancelExpiredCheckout = async () => {
            const success = await dispatch(cancelCheckout());

            if (success) {
                toast.error("Vrijeme za naplatu je isteklo.");
                navigate("/cart", { replace: true });
            } else {
                toast.error("Automatski prekid naplate nije uspio.");
            }
        };

        cancelExpiredCheckout();
    }, [secondsLeft, dispatch, navigate]);

    // Inicijalizacija naplate
    useEffect(() => {
        if (reservationRequestStarted.current) return;

        reservationRequestStarted.current = true;

        const initializeCheckout = async () => {
            const existingCart = await dispatch(getUserCart());

            if (existingCart?.performances?.some(
                (seat) => seat.status === "HELD" && seat.heldUntil
            )) {
                return;
            }

            if (cart?.length > 0) {
                const sendCartItems = cart.map((item) => ({
                    performanceSeat: {
                        performanceSeatId: item.performanceSeatId,
                    },
                }));

                const success = await dispatch(createUserCart(sendCartItems));

                if (success) return;
            }

            toast.error("Nije moguće pokrenuti naplatu.");
            navigate("/cart", { replace: true });
        };

        initializeCheckout();
    }, [dispatch, cart, cartId, navigate]);

    const isExpired = secondsLeft === 0;
    const canContinue = !!cartId && !isLoading && !errorMessage && !isCancelling && !isExpired;

    return (
        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">
            <div className="max-w-[1400px] mx-auto lg:px-14 sm:px-8 px-4 py-10">
                {/* Zaglavlje */}
                <div className="border-l-4 border-theatre-primary pl-4 mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold">
                        Naplata
                    </h1>
                    <p className="text-theatre-muted text-sm mt-3">
                        Pregledajte narudžbu i dovršite kupnju ulaznica.
                    </p>
                </div>

                {/* Odbrojavanje */}
                {secondsLeft !== null && (
                    <div className="flex flex-wrap items-center justify-between gap-4 bg-theatre-surface border border-theatre-border rounded-xl p-5 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 flex items-center justify-center bg-blue-500/10 rounded-full">
                                <FaClock size={23} className="text-blue-400" />
                            </div>
                            <div>
                                <h2 className="text-sm sm:text-base font-semibold">
                                    Preostalo vrijeme za naplatu
                                </h2>
                                <p className="text-xs text-theatre-muted mt-1">
                                    Dovršite kupnju prije isteka vremena.
                                </p>
                            </div>
                        </div>

                        <span className={`text-3xl font-bold tabular-nums ${
                            secondsLeft <= 120 ? "text-red-400" : "text-green-400"
                        }`}>
                            {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                            {String(secondsLeft % 60).padStart(2, "0")}
                        </span>
                    </div>
                )}

                {/* Koraci naplate */}
                <div className="bg-theatre-surface border border-theatre-border rounded-xl p-6 mb-8">
                    <Stepper
                        activeStep={activeStep}
                        alternativeLabel
                        sx={{
                            "& .MuiStepLabel-label": {
                                color: "#94a3b8",
                                fontFamily: "Montserrat, sans-serif",
                                fontSize: "13px",
                            },
                            "& .MuiStepLabel-label.Mui-active": {
                                color: "#f8fafc",
                                fontWeight: 600,
                            },
                            "& .MuiStepLabel-label.Mui-completed": {
                                color: "#cbd5e1",
                            },
                            "& .MuiStepIcon-root": {
                                color: "#475569",
                                fontSize: "30px",
                            },
                            "& .MuiStepIcon-root.Mui-active": {
                                color: "#2563eb",
                            },
                            "& .MuiStepIcon-root.Mui-completed": {
                                color: "#22c55e",
                            },
                            "& .MuiStepConnector-line": {
                                borderColor: "#334155",
                                borderTopWidth: 2,
                            },
                        }}
                    >
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </div>

                {/* Sadržaj naplate */}
                {isLoading ? (
                    <Skeleton />
                ) : errorMessage ? (
                    <ErrorPage message={errorMessage} />
                ) : (
                    <div>
                        {activeStep === 0 && (
                            <OrderSummary
                                totalPrice={totalPrice}
                                cart={cart}
                                paymentMethod="Stripe"
                            />
                        )}

                        {activeStep === 1 && !isExpired && (
                            <StripePayment />
                        )}
                    </div>
                )}

                {/* Navigacija */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theatre-border mt-8 pt-6">
                    <button
                        type="button"
                        disabled={activeStep === 0 || isCancelling}
                        onClick={handleBack}
                        className="flex items-center gap-2 border border-slate-600 rounded-lg px-5 py-3 text-sm font-medium hover:bg-theatre-hover disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <FaArrowLeft size={14} />
                        Povratak
                    </button>

                    <button
                        type="button"
                        disabled={isCancelling}
                        onClick={() => setOpenCancelDialog(true)}
                        className="text-red-400 hover:text-red-300 text-sm font-semibold px-4 py-3 disabled:opacity-50"
                    >
                        Prekini naplatu
                    </button>

                    {activeStep < steps.length - 1 && (
                        <button
                            type="button"
                            disabled={!canContinue}
                            onClick={handleNext}
                            className="flex items-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg px-6 py-3 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Nastavi
                            <FaArrowRight size={14} />
                        </button>
                    )}
                </div>
            </div>

            {/* Potvrda prekida naplate */}
            <Dialog
                open={openCancelDialog}
                onClose={() => {
                    if (!isCancelling) setOpenCancelDialog(false);
                }}
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: "#1e293b",
                            color: "#f8fafc",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                        },
                    },
                }}
            >
                <DialogTitle sx={{ fontWeight: 600, fontFamily: "Montserrat" }}>
                    Prekinuti naplatu?
                </DialogTitle>

                <DialogContent sx={{ color: "#cbd5e1", fontSize: "14px" }}>
                    Jeste li sigurni da želite prekinuti naplatu?
                    Odabrana sjedala bit će oslobođena i ponovno dostupna drugim korisnicima.
                </DialogContent>

                <DialogActions sx={{ padding: "16px", flexWrap: "wrap" }}>
                    <button
                        type="button"
                        disabled={isCancelling}
                        onClick={() => setOpenCancelDialog(false)}
                        className="border border-slate-600 rounded-lg px-4 py-2 text-sm hover:bg-theatre-hover disabled:opacity-50"
                    >
                        Nastavi naplatu
                    </button>

                    <button
                        type="button"
                        disabled={isCancelling}
                        onClick={handleCancelCheckout}
                        className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50"
                    >
                        {isCancelling ? "Prekidanje..." : "Prekini naplatu"}
                    </button>
                </DialogActions>
            </Dialog>
        </main>
    );
};

export default Checkout;