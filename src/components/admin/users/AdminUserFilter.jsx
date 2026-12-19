import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaUndo } from "react-icons/fa";

const AdminUserFilter = ({ isProcessing = false }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const urlSearch = searchParams.get("search") || "";
    const [search, setSearch] = useState(urlSearch);

    const blocked = searchParams.get("blocked") || "";
    const role = searchParams.get("role") || "";
    const emailVerified = searchParams.get("emailVerified") || "";

    // Zajednički stilovi
    const inputStyle = `
        w-full h-11 rounded-lg border border-slate-600
        bg-theatre-bg text-slate-100
        text-sm font-medium font-montserrat
        placeholder:text-slate-400
        outline-none transition-colors duration-200
        hover:border-slate-500
        focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
        disabled:opacity-50 disabled:cursor-not-allowed
        [color-scheme:dark]
    `;

    const labelStyle =
        "block text-sm font-semibold text-slate-200 mb-2";

    const selectStyle = `${inputStyle} px-3 cursor-pointer`;

    const optionStyle = "bg-theatre-surface text-slate-100";

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setSearch(urlSearch);
    }, [urlSearch]);

    // Odgoda pretraživanja
    useEffect(() => {
        const searchTerm = search.trim();

        if (searchTerm === urlSearch || isProcessing) return;

        const timeout = setTimeout(() => {
            const params = new URLSearchParams(searchParams);

            if (searchTerm) {
                params.set("search", searchTerm);
            } else {
                params.delete("search");
            }

            params.set("page", "1");

            setSearchParams(params, { replace: true });
        }, 500);

        return () => clearTimeout(timeout);
    }, [
        search,
        urlSearch,
        searchParams,
        setSearchParams,
        isProcessing,
    ]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (name, value) => {
        if (isProcessing) return;

        const params = new URLSearchParams(searchParams);

        if (value !== "") {
            params.set(name, value);
        } else {
            params.delete(name);
        }

        params.set("page", "1");

        setSearchParams(params);
    };

    // Poništavanje svih filtera
    const handleResetFilters = () => {
        if (isProcessing) return;

        setSearch("");

        setSearchParams({
            page: "1",
        });
    };

    const hasFilters =
        search !== "" ||
        blocked !== "" ||
        role !== "" ||
        emailVerified !== "";

    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-[1.5fr_1fr_1fr_1fr_auto] gap-5 items-end">
                {/* Pretraživanje korisnika */}
                <div className="sm:col-span-2 2xl:col-span-1">
                    <label
                        htmlFor="user-search"
                        className={labelStyle}
                    >
                        Pretraži korisnike
                    </label>

                    <div className="relative">
                        <FaSearch
                            size={15}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />

                        <input
                            id="user-search"
                            type="search"
                            placeholder="Korisničko ime ili e-mail"
                            value={search}
                            disabled={isProcessing}
                            onChange={(e) => setSearch(e.target.value)}
                            className={`${inputStyle} pl-11 pr-4`}
                        />
                    </div>
                </div>

                {/* Status korisničkog računa */}
                <div>
                    <label
                        htmlFor="user-status-filter"
                        className={labelStyle}
                    >
                        Status računa
                    </label>

                    <select
                        id="user-status-filter"
                        value={blocked}
                        disabled={isProcessing}
                        onChange={(e) =>
                            handleFilterChange("blocked", e.target.value)
                        }
                        className={selectStyle}
                    >
                        <option value="" className={optionStyle}>
                            Svi statusi
                        </option>
                        <option value="false" className={optionStyle}>
                            Aktivan
                        </option>
                        <option value="true" className={optionStyle}>
                            Blokiran
                        </option>
                    </select>
                </div>

                {/* Korisnička uloga */}
                <div>
                    <label
                        htmlFor="user-role-filter"
                        className={labelStyle}
                    >
                        Korisnička uloga
                    </label>

                    <select
                        id="user-role-filter"
                        value={role}
                        disabled={isProcessing}
                        onChange={(e) =>
                            handleFilterChange("role", e.target.value)
                        }
                        className={selectStyle}
                    >
                        <option value="" className={optionStyle}>
                            Sve uloge
                        </option>
                        <option value="ROLE_USER" className={optionStyle}>
                            Korisnik
                        </option>
                        <option value="ROLE_ADMIN" className={optionStyle}>
                            Administrator
                        </option>
                    </select>
                </div>

                {/* Verifikacija e-mail adrese */}
                <div>
                    <label
                        htmlFor="user-verification-filter"
                        className={labelStyle}
                    >
                        Verifikacija
                    </label>

                    <select
                        id="user-verification-filter"
                        value={emailVerified}
                        disabled={isProcessing}
                        onChange={(e) =>
                            handleFilterChange(
                                "emailVerified",
                                e.target.value
                            )
                        }
                        className={selectStyle}
                    >
                        <option value="" className={optionStyle}>
                            Svi korisnici
                        </option>
                        <option value="true" className={optionStyle}>
                            Verificiran
                        </option>
                        <option value="false" className={optionStyle}>
                            Nije verificiran
                        </option>
                    </select>
                </div>

                {/* Poništavanje filtera */}
                <button
                    type="button"
                    onClick={handleResetFilters}
                    disabled={!hasFilters || isProcessing}
                    className="flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold whitespace-nowrap hover:bg-theatre-hover hover:border-slate-500 hover:text-white transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FaUndo size={13} />
                    Poništi filtere
                </button>
            </div>
        </div>
    );
};

export default AdminUserFilter;