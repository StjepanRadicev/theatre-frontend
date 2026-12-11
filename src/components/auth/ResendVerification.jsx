import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaPaperPlane, FaArrowLeft, FaInfoCircle, FaExclamationCircle } from "react-icons/fa";
import api from "../../api/api";
import Spinners from "../shared/Spinners";

const ResendVerification = () => {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isLoading) return;

        setIsLoading(true);
        setMessage("");
        setError("");

        try {
            const { data } = await api.post("/auth/resend-verification", {
                email: email.trim(),
            });

            setMessage(data?.message ||
                "Ako je vaša e-mail adresa registrirana i nije potvrđena, bit će poslana nova poveznica za potvrdu računa."
            );
        } catch (err) {
            setError(err?.response?.data?.message ||
                "Slanje poruke nije uspjelo. Pokušajte ponovno kasnije."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-[calc(100vh-64px)] bg-theatre-bg text-theatre-text font-montserrat flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-[450px] bg-theatre-surface border border-theatre-border rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="flex flex-col items-center text-center pb-6 border-b border-theatre-border">
                    <div className="w-16 h-16 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-xl mb-5">
                        <FaEnvelope size={30} className="text-blue-400" />
                    </div>
                    <h1 className="text-2xl font-bold">Potvrda e-mail adrese</h1>
                    <p className="text-sm text-theatre-muted mt-3 leading-relaxed">
                        Unesite svoju e-mail adresu za ponovno slanje poveznice za potvrdu računa.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-300">
                            E-mail adresa
                        </label>
                        <input
                            id="email"
                            type="email"
                            required
                            autoComplete="email"
                            disabled={isLoading}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Unesite e-mail adresu"
                            className="w-full bg-theatre-bg border border-slate-600 rounded-lg px-3 py-2.5 text-sm text-theatre-text placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                        />
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-2 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {isLoading ? (
                            <><Spinners /> Slanje u tijeku...</>
                        ) : (
                            <><FaPaperPlane size={14} /> Pošalji novu poveznicu</>
                        )}
                    </button>
                </form>

                {message && (
                    <div role="status" className="flex items-start gap-3 mt-5 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm text-blue-300">
                        <FaInfoCircle size={18} className="shrink-0 mt-0.5" />
                        <p>{message}</p>
                    </div>
                )}

                {error && (
                    <div role="alert" className="flex items-start gap-3 mt-5 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400">
                        <FaExclamationCircle size={18} className="shrink-0 mt-0.5" />
                        <p>{error}</p>
                    </div>
                )}

                <div className="border-t border-theatre-border mt-6 pt-6 text-center">
                    <Link to="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                        <FaArrowLeft size={14} />
                        Povratak na prijavu
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default ResendVerification;