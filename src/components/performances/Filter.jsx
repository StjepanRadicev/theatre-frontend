import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowUp, FiRefreshCcw, FiSearch, FiSliders } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";

const selectStyles = {
    minWidth: 160,

    "& .MuiOutlinedInput-root": {
        color: "var(--color-theatre-text)",
        backgroundColor: "var(--color-theatre-bg)",
        borderRadius: "8px",
        fontFamily: "Montserrat, sans-serif",
        fontSize: "14px",

        "& fieldset": {
            borderColor: "#475569",
        },
        "&:hover fieldset": {
            borderColor: "#60a5fa",
        },
        "&.Mui-focused fieldset": {
            borderColor: "#2563eb",
        },
    },

    "& .MuiInputLabel-root": {
        color: "#94a3b8",
        fontFamily: "Montserrat, sans-serif",
        fontSize: "14px",

        "&.Mui-focused": {
            color: "#60a5fa",
        },
    },

    "& .MuiSelect-icon": {
        color: "#94a3b8",
    },
};

const menuProps = {
    slotProps: {
        paper: {
            sx: {
                mt: 1,
                bgcolor: "var(--color-theatre-surface)",
                color: "var(--color-theatre-text)",
                border: "1px solid #334155",
                borderRadius: "8px",

                "& .MuiMenuItem-root": {
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: "14px",

                    "&:hover": {
                        backgroundColor: "#334155",
                    },

                    "&.Mui-selected": {
                        backgroundColor: "rgba(37, 99, 235, 0.2)",
                    },

                    "&.Mui-selected:hover": {
                        backgroundColor: "rgba(37, 99, 235, 0.3)",
                    },
                },
            },
        },
    },
};

const Filter = ({ categories = [] }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const category = searchParams.get("category") || "all";
    const sortOrder = searchParams.get("sortDir") === "desc" ? "desc" : "asc";
    const sortBy = searchParams.get("sortBy") === "price" ? "price" : "localDateTime";
    const currentSearchTerm = searchParams.get("name") || "";

    const [searchTerm, setSearchTerm] = useState(currentSearchTerm);

    // Sinkronizacija pretraživanja s URL-om
    useEffect(() => {
        setSearchTerm(currentSearchTerm);
    }, [currentSearchTerm]);

    // Debounce pretraživanja
    useEffect(() => {
        const handler = setTimeout(() => {
            const keyword = searchTerm.trim();

            if (currentSearchTerm === keyword) return;

            const params = new URLSearchParams(searchParams);

            if (keyword) {
                params.set("name", keyword);
            } else {
                params.delete("name");
            }

            params.set("page", "1");
            setSearchParams(params);
        }, 700);

        return () => clearTimeout(handler);
    }, [searchTerm, currentSearchTerm, searchParams, setSearchParams]);

    const updateFilter = (key, value) => {
        const params = new URLSearchParams(searchParams);

        if (value === "all" || !value) {
            params.delete(key);
        } else {
            params.set(key, value);
        }

        params.set("page", "1");
        setSearchParams(params);
    };

    const handleCategoryChange = (event) => {
        updateFilter("category", event.target.value);
    };

    const handleSortByChange = (event) => {
        updateFilter("sortBy", event.target.value);
    };

    const toggleSortOrder = () => {
        updateFilter("sortDir", sortOrder === "asc" ? "desc" : "asc");
    };

    const handleClearFilters = () => {
        setSearchTerm("");
        setSearchParams({});
    };

    return (
        <section className="bg-theatre-surface border border-theatre-border rounded-xl p-5">
            <div className="flex items-center gap-3 mb-5">
                <FiSliders className="text-blue-400" size={20} />
                <h2 className="text-base font-semibold text-theatre-text">
                    Filtriranje izvedbi
                </h2>
            </div>

            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                {/* Pretraživanje */}
                <div className="relative flex items-center flex-1 min-w-0">
                    <FiSearch className="absolute left-3 text-theatre-muted" size={18} />
                    <input
                        type="search"
                        aria-label="Traži predstave"
                        placeholder="Traži predstave..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        className="w-full h-10 bg-theatre-bg border border-slate-600 rounded-lg pl-10 pr-4 text-sm text-theatre-text placeholder:text-theatre-muted focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center gap-4">
                    {/* Kategorije */}
                    <FormControl size="small" sx={selectStyles}>
                        <InputLabel id="category-select-label">
                            Kategorije
                        </InputLabel>

                        <Select
                            labelId="category-select-label"
                            value={
                                categories.some(item => item.categoryName === category)
                                    ? category
                                    : "all"
                            }
                            label="Kategorije"
                            onChange={handleCategoryChange}
                            MenuProps={menuProps}
                        >
                            <MenuItem value="all">Sve kategorije</MenuItem>

                            {categories.map((item) => (
                                <MenuItem
                                    key={item.categoryId}
                                    value={item.categoryName}
                                >
                                    {item.categoryName}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Sortiranje */}
                    <FormControl size="small" sx={selectStyles}>
                        <InputLabel id="sort-by-label">
                            Sortiraj prema
                        </InputLabel>

                        <Select
                            labelId="sort-by-label"
                            value={sortBy}
                            label="Sortiraj prema"
                            onChange={handleSortByChange}
                            MenuProps={menuProps}
                        >
                            <MenuItem value="localDateTime">
                                Datum i vrijeme
                            </MenuItem>
                            <MenuItem value="price">Cijena</MenuItem>
                        </Select>
                    </FormControl>

                    {/* Smjer sortiranja */}
                    <button
                        type="button"
                        onClick={toggleSortOrder}
                        className="h-10 flex items-center justify-center gap-2 bg-theatre-primary hover:bg-theatre-primary-hover text-white rounded-lg px-4 text-sm font-semibold transition-colors cursor-pointer"
                    >
                        {sortOrder === "asc" ? (
                            <FiArrowUp size={18} />
                        ) : (
                            <FiArrowDown size={18} />
                        )}
                        {sortOrder === "asc" ? "Uzlazno" : "Silazno"}
                    </button>

                    {/* Čišćenje filtera */}
                    <button
                        type="button"
                        onClick={handleClearFilters}
                        className="h-10 flex items-center justify-center gap-2 border border-slate-600 hover:bg-theatre-hover text-theatre-text rounded-lg px-4 text-sm font-medium transition-colors cursor-pointer"
                    >
                        <FiRefreshCcw size={16} />
                        Očisti filtere
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Filter;