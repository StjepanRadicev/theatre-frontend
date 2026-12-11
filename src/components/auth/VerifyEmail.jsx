import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaCheckCircle, FaExclamationTriangle, FaArrowRight } from "react-icons/fa";
import api from "../../api/api";
import Spinners from "../shared/Spinners";

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("");
    const requestedToken = useRef(null);

    useEffect(() => {
        if (!token) {
            setStatus("error");
            setMessage("Nedostaje poveznica za potvrdu računa.");
            return;
        }

        if (requestedToken.current === token) return;
        requestedToken.current = token;

        setStatus("loading");
        setMessage("");

        const verifyEmail = async () => {
            try {
                const { data } = await api.post("/auth/verify-email", { token });
                setStatus("success");
                setMessage(data?.message || "Vaša e-mail adresa je uspješno potvrđena.");
            } catch (error) {
                setStatus("error");
                setMessage(error?.response?.data?.message ||
                    "Potvrda e-mail adrese nije uspjela."
                );
            }
        };

        verifyEmail();
    }, [token]);

    return (
        <main className="min-h-[calc(100vh-64px)] bg-theatre-bg text-theatre-text font-montserrat flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-[450px] bg-theatre-surface border border-theatre-border rounded-2xl shadow-xl p-6 sm:p-8 text-center">
                {status === "loading" && (
                    <div className="flex flex-col items-center gap-5 py-5">
                        <Spinners size={56} className="text-blue-400" />
                        <h1 className="text-xl font-semibold">Potvrđivanje e-mail adrese</h1>
                        <p className="text-sm text-theatre-muted">
                            Provjeravamo vašu poveznicu za potvrdu računa.
                        </p>
                    </div>
                )}

                {status === "success" && (
                    <>
                        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaCheckCircle size={56} className="text-green-400" />
                        </div>
                        <h1 className="text-2xl font-bold mb-4">
                            Račun je uspješno potvrđen!
                        </h1>
                        <p className="text-sm text-theatre-muted leading-relaxed">
                            {message}
                        </p>
                        <p className="text-sm text-theatre-muted mt-2">
                            Sada se možete prijaviti u svoj korisnički račun.
                        </p>
                        <Link to="/login" className="flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 mt-8 text-sm font-semibold transition-colors">
                            Prijavi se
                            <FaArrowRight size={14} />
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaExclamationTriangle size={44} className="text-red-400" />
                        </div>
                        <h1 className="text-2xl font-bold mb-4">
                            Potvrda računa nije uspjela
                        </h1>
                        <p role="alert" className="text-sm text-theatre-muted leading-relaxed">
                            {message}
                        </p>
                        <div className="flex flex-col gap-3 mt-8">
                            <Link to="/resend-verification" className="bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 text-sm font-semibold transition-colors">
                                Zatraži novu poveznicu
                            </Link>
                            <Link to="/login" className="border border-slate-600 hover:bg-theatre-hover rounded-lg py-3.5 text-sm font-medium transition-colors">
                                Povratak na prijavu
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
};

export default VerifyEmail;