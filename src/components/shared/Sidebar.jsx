import { FaTachometerAlt, FaArrowLeft } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { adminNavigation } from "../../utils";
import classNames from "classnames";

const Sidebar = () => {
    const pathName = useLocation().pathname;

    return (
        <div className="flex grow flex-col overflow-y-auto bg-theatre-navbar border-r border-theatre-border px-5 py-6">
            {/* Zaglavlje */}
            <div className="flex items-center gap-3 pb-6 border-b border-theatre-border">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-xl">
                    <FaTachometerAlt size={24} className="text-blue-400" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-theatre-text">
                        Administracija
                    </h1>
                    <p className="text-xs text-theatre-muted mt-1">
                        Upravljanje kazalištem
                    </p>
                </div>
            </div>

            {/* Navigacija */}
            <nav className="flex flex-1 flex-col mt-7" aria-label="Administratorska navigacija">
                <p className="px-3 mb-4 text-xs font-semibold tracking-wider uppercase text-theatre-muted">
                    Upravljanje
                </p>
                <ul role="list" className="space-y-2">
                    {adminNavigation.map((item) => {
                        const isActive = pathName === item.href ||
                            (item.href !== "/admin" && pathName.startsWith(`${item.href}/`));

                        return (
                            <li key={item.name}>
                                <Link
                                    to={item.href}
                                    aria-current={isActive ? "page" : undefined}
                                    className={classNames(
                                        "group flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium border transition-colors",
                                        isActive
                                            ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                                            : "border-transparent text-theatre-muted hover:bg-theatre-surface hover:text-theatre-text"
                                    )}
                                >
                                    <item.icon className="text-xl shrink-0" />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Povratak u korisnički dio */}
            <div className="border-t border-theatre-border pt-5 mt-6">
                <Link
                    to="/"
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-theatre-muted hover:bg-theatre-surface hover:text-theatre-text transition-colors"
                >
                    <FaArrowLeft size={16} />
                    Povratak na naslovnicu
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;