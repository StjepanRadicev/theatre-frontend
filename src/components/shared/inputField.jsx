import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const InputField = ({
    label,
    id,
    type,
    errors,
    register,
    required,
    message,
    className,
    min,
    placeholder,
    suffix,
    validate,
    dark = false,
    autoComplete,
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const hasError = !!errors?.[id]?.message;
    const inputType = isPassword && showPassword ? "text" : type;

    return (
        <div className="flex flex-col gap-1.5 w-full">
            <label htmlFor={id} className={`${className || ""} font-semibold text-sm ${dark ? "text-slate-300" : "text-slate-800"}`}>
                {label}
            </label>

            <div className="relative w-full">
                <input
                    type={inputType}
                    id={id}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    step={
                        id === "price" ? "0.01" :
                        id === "discount" ? "1" :
                        id === "duration" ? "1" : undefined
                    }
                    min={id === "duration" ? 1 : undefined}
                    max={id === "duration" ? 360 : undefined}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${id}-error` : undefined}
                    className={`${className || ""} w-full px-3 py-2.5 text-sm border rounded-lg outline-none transition-colors
                        ${suffix || isPassword ? "pr-12" : ""}
                        ${dark
                            ? "bg-theatre-bg text-theatre-text placeholder:text-slate-500"
                            : "bg-transparent text-slate-800"}
                        ${hasError
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : `${dark ? "border-slate-600" : "border-slate-700"} focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
                    `}
                    {...register(id, {
                        required: {
                            value: !!required,
                            message,
                        },
                        minLength: min ? {
                            value: min,
                            message: `Potrebno je najmanje ${min} znakova.`,
                        } : undefined,
                        pattern:
                            type === "email" ? {
                                value: /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i,
                                message: "Unesite ispravnu e-mail adresu.",
                            } : type === "url" ? {
                                value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})(\/[\w .-]*)*\/?$/,
                                message: "Unesite ispravnu URL adresu.",
                            } : undefined,
                        validate: (value) => {
                            if (value === "" || value == null) return true;

                            if (id === "price") {
                                if (!/^\d+(\.\d{1,2})?$/.test(value) || Number(value) <= 0) {
                                    return "Unesite cijenu veću od 0 s najviše dvije decimale.";
                                }
                            }

                            if (id === "discount") {
                                if (!/^\d+$/.test(value) || Number(value) > 100) {
                                    return "Popust mora biti cijeli broj između 0 i 100.";
                                }
                            }

                            if (id === "duration") {
                                if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 360) {
                                    return "Trajanje mora biti između 1 i 360 minuta.";
                                }
                            }

                            return validate ? validate(value) : true;
                        },
                    })}
                />

                {isPassword ? (
                    <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        aria-label={showPassword ? "Sakrij zaporku" : "Prikaži zaporku"}
                        className={`absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer transition-colors ${dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"}`}
                    >
                        {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                    </button>
                ) : suffix && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                        {suffix}
                    </span>
                )}
            </div>

            {hasError && (
                <p id={`${id}-error`} className={`text-xs font-medium ${dark ? "text-red-400" : "text-red-600"}`}>
                    {errors[id].message}
                </p>
            )}
        </div>
    );
};

export default InputField;