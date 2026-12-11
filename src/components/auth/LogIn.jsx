import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineLogin } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { authenticateSignInUser } from "../../store/actions";
import InputField from "../shared/inputField";
import Spinners from "../shared/Spinners";
import toast from "react-hot-toast";

const LogIn = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loader, setLoader] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ mode: "onTouched" });

    const loginHandler = (data) => {
        if (loader) return;
        dispatch(authenticateSignInUser(data, toast, reset, navigate, setLoader));
    };

    return (
        <main className="min-h-[calc(100vh-64px)] bg-theatre-bg text-theatre-text font-montserrat flex items-center justify-center px-4 py-12">
            <form onSubmit={handleSubmit(loginHandler)} className="w-full max-w-[450px] bg-theatre-surface border border-theatre-border rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="flex flex-col items-center text-center pb-6 border-b border-theatre-border">
                    <div className="w-16 h-16 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-xl mb-5">
                        <AiOutlineLogin size={36} className="text-blue-400" />
                    </div>
                    <h1 className="text-3xl font-bold">Prijava</h1>
                    <p className="text-sm text-theatre-muted mt-3">
                        Pristupite svojem korisničkom računu.
                    </p>
                </div>

                <div className="flex flex-col gap-5 mt-6">
                    <InputField
                        dark
                        label="Korisničko ime"
                        required
                        id="username"
                        type="text"
                        message="Korisničko ime je obvezno."
                        placeholder="Unesite korisničko ime"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        dark
                        label="Zaporka"
                        required
                        id="password"
                        type="password"
                        message="Zaporka je obvezna."
                        placeholder="Unesite zaporku"
                        register={register}
                        errors={errors}
                    />
                </div>

                <button type="submit" disabled={loader} className="w-full flex items-center justify-center gap-2 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 mt-6 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    {loader ? (
                        <><Spinners /> Prijava u tijeku...</>
                    ) : (
                        "Prijavi se"
                    )}
                </button>

                <div className="border-t border-theatre-border mt-6 pt-6 text-center">
                    <p className="text-sm text-theatre-muted">
                        Još nemate račun?
                    </p>
                    <Link to="/register" className="inline-block text-blue-400 hover:text-blue-300 text-sm font-semibold mt-2 transition-colors">
                        Registrirajte se
                    </Link>
                </div>

                <div className="mt-6 text-center">
                    <Link to="/resend-verification" className="text-xs text-theatre-muted hover:text-blue-400 transition-colors">
                        Niste primili e-poruku za potvrdu računa?
                    </Link>
                </div>
            </form>
        </main>
    );
};

export default LogIn;