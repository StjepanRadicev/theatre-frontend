import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaUserPlus } from "react-icons/fa6";
import { registerNewUser } from "../../store/actions";
import InputField from "../shared/inputField";
import Spinners from "../shared/Spinners";
import toast from "react-hot-toast";

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loader, setLoader] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setError,
        getValues,
        formState: { errors },
    } = useForm({ mode: "onTouched" });

    const registerHandler = (data) => {
        if (loader) return;

        const { confirmPassword, ...sendData } = data;
        dispatch(registerNewUser(sendData, toast, reset, navigate, setLoader, setError));
    };

    return (
        <main className="min-h-[calc(100vh-64px)] bg-theatre-bg text-theatre-text font-montserrat flex items-center justify-center px-4 py-12">
            <form onSubmit={handleSubmit(registerHandler)} className="w-full max-w-[450px] bg-theatre-surface border border-theatre-border rounded-2xl shadow-xl p-6 sm:p-8">
                <div className="flex flex-col items-center text-center pb-6 border-b border-theatre-border">
                    <div className="w-16 h-16 flex items-center justify-center bg-purple-500/10 border border-purple-500/20 rounded-xl mb-5">
                        <FaUserPlus size={30} className="text-purple-400" />
                    </div>
                    <h1 className="text-3xl font-bold">Registracija</h1>
                    <p className="text-sm text-theatre-muted mt-3">
                        Izradite svoj korisnički račun.
                    </p>
                </div>

                <div className="flex flex-col gap-5 mt-6">
                    <InputField
                        dark
                        label="Korisničko ime"
                        required
                        id="username"
                        type="text"
                        min={3}
                        message="Korisničko ime je obvezno."
                        placeholder="Unesite korisničko ime"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        dark
                        label="E-mail adresa"
                        required
                        id="email"
                        type="email"
                        message="E-mail adresa je obvezna."
                        placeholder="Unesite e-mail adresu"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        dark
                        label="Zaporka"
                        required
                        id="password"
                        type="password"
                        min={6}
                        message="Zaporka je obvezna."
                        placeholder="Unesite zaporku"
                        register={register}
                        errors={errors}
                    />
                    <InputField
                        dark
                        label="Potvrdite zaporku"
                        required
                        id="confirmPassword"
                        type="password"
                        min={6}
                        message="Potvrda zaporke je obvezna."
                        placeholder="Ponovno unesite zaporku"
                        register={register}
                        errors={errors}
                        validate={(value) =>
                            value === getValues("password") ||
                            "Zaporke se ne podudaraju."
                        }
                    />
                </div>

                <button type="submit" disabled={loader} className="w-full flex items-center justify-center gap-2 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg py-3.5 mt-6 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    {loader ? (
                        <><Spinners /> Registracija u tijeku...</>
                    ) : (
                        "Izradi račun"
                    )}
                </button>

                <div className="border-t border-theatre-border mt-6 pt-6 text-center">
                    <p className="text-sm text-theatre-muted">
                        Već imate račun?
                    </p>
                    <Link to="/login" className="inline-block text-blue-400 hover:text-blue-300 text-sm font-semibold mt-2 transition-colors">
                        Prijavite se
                    </Link>
                </div>
            </form>
        </main>
    );
};

export default Register;