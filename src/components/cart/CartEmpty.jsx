import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { FaTicketAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const CartEmpty = () => {
    return (
        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat px-4">
            <div className="min-h-[65vh] flex flex-col items-center justify-center text-center max-w-lg mx-auto py-12">
                <div className="w-28 h-28 flex items-center justify-center bg-theatre-surface border border-theatre-border rounded-full mb-8">
                    <MdShoppingCart size={56} className="text-blue-400" />
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold">
                    Vaša košarica je prazna
                </h1>

                <p className="text-theatre-muted text-sm sm:text-base leading-relaxed mt-4">
                    Istražite aktualni repertoar i odaberite sjedala
                    za svoju sljedeću predstavu.
                </p>

                <Link
                    to="/performances"
                    className="mt-8 flex items-center justify-center gap-3 bg-theatre-primary hover:bg-theatre-primary-hover text-white px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors"
                >
                    <FaTicketAlt size={18} />
                    Pogledaj izvedbe
                </Link>

                <Link
                    to="/"
                    className="mt-5 flex items-center gap-2 text-sm text-theatre-muted hover:text-theatre-text transition-colors"
                >
                    <MdArrowBack size={18} />
                    Povratak na naslovnicu
                </Link>
            </div>
        </main>
    );
};

export default CartEmpty;