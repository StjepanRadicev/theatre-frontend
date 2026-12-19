import { FaExclamationTriangle } from "react-icons/fa";

const ErrorPage = ({ message }) => {
    return (
        <div role="alert" className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="w-24 h-24 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mb-6">
                <FaExclamationTriangle size={42} className="text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-theatre-text mb-3">
                Došlo je do pogreške
            </h2>
            <p className="text-theatre-muted text-sm leading-relaxed max-w-lg">
                {message || "Došlo je do neočekivane pogreške. Pokušajte ponovno kasnije."}
            </p>
        </div>
    );
};

export default ErrorPage;