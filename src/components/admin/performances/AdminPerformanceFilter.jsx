import { useEffect, useState, forwardRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    InputAdornment,
    Alert,
} from "@mui/material";
import { FaSearch, FaUndo } from "react-icons/fa";
import { fetchAllHall } from "../../../store/actions";
import DatePicker, { registerLocale } from "react-datepicker";
import { format, parseISO, isValid } from "date-fns";
import { hr } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

const filterFieldStyles = {
    "& .MuiInputLabel-root": {
        color: "#94a3b8",
        fontSize: "14px",
    },
    "& .MuiInputLabel-root.Mui-focused": {
        color: "#60a5fa",
    },
    "& .MuiOutlinedInput-root": {
        height: "40px",
        color: "#f8fafc",
        backgroundColor: "#0f172a",
        borderRadius: "8px",
        fontSize: "14px",
        "& fieldset": {
            borderColor: "#475569",
        },
        "&:hover fieldset": {
            borderColor: "#64748b",
        },
        "&.Mui-focused fieldset": {
            borderColor: "#3b82f6",
        },
    },
    "& .MuiSvgIcon-root": {
        color: "#94a3b8",
    },
    "& input": {
        colorScheme: "dark",
    },
};

const menuProps = {
    PaperProps: {
        sx: {
            backgroundColor: "#1e293b",
            color: "#f8fafc",
            border: "1px solid #334155",
            borderRadius: "8px",
            "& .MuiMenuItem-root": {
                fontSize: "14px",
            },
            "& .MuiMenuItem-root:hover": {
                backgroundColor: "#334155",
            },
            "& .MuiMenuItem-root.Mui-selected": {
                backgroundColor: "rgba(37, 99, 235, 0.2)",
                color: "#93c5fd",
            },
            "& .MuiMenuItem-root.Mui-selected:hover": {
                backgroundColor: "rgba(37, 99, 235, 0.3)",
            },
        },
    },
};

registerLocale("hr", hr);

const CustomDateInput = forwardRef((props, ref) => (
    <TextField
        {...props}
        inputRef={ref}
        size="small"
        fullWidth
        slotProps={{
            inputLabel: {
                shrink: true,
            },
        }}
        sx={{
            ...filterFieldStyles,
            "& input": {
                ...filterFieldStyles["& input"],
                paddingRight: "34px",
            },
        }}
    />
));

const PerformanceDateInput = ({ id, label, value, onChange }) => {

    const selectedDate = value ? parseISO(value) : null;

    return (
        <div className="w-full min-w-0">
            <DatePicker
                id={id}
                selected={
                    selectedDate && isValid(selectedDate)
                        ? selectedDate
                        : null
                }
                onChange={(date) =>
                    onChange(date ? format(date, "yyyy-MM-dd") : "")
                }
                locale="hr"
                dateFormat="dd/MM/yyyy"
                dateFormatCalendar="LLLL yyyy"
                calendarStartDay={1}
                placeholderText="dd/mm/yyyy"
                previousMonthAriaLabel="Prethodni mjesec"
                nextMonthAriaLabel="Sljedeći mjesec"
                previousMonthButtonLabel="Prethodni mjesec"
                nextMonthButtonLabel="Sljedeći mjesec"
                isClearable
                clearButtonTitle="Obriši datum"
                ariaLabelClose="Obriši datum"
                wrapperClassName="w-full"
                customInput={
                    <CustomDateInput label={label} />
                }
            />
        </div>
    );
};



const AdminPerformanceFilter = () => {
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const { halls } = useSelector((state) => state.halls);

    const urlName = searchParams.get("name") || "";
    const hallId = searchParams.get("hallId") || "";
    const status = searchParams.get("status") || "";
    const dateFrom = searchParams.get("dateFrom") || "";
    const dateTo = searchParams.get("dateTo") || "";
    const sortBy = searchParams.get("sortBy") || "localDateTime";
    const sortDir = searchParams.get("sortDir") || "asc";

    const [name, setName] = useState(urlName);
    const [dateError, setDateError] = useState("");

    // Dohvaćanje dvorana
    useEffect(() => {
        dispatch(fetchAllHall());
    }, [dispatch]);

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setName(urlName);
    }, [urlName]);

    // Debounce pretraživanja
    useEffect(() => {
        const searchTerm = name.trim();

        if (searchTerm === urlName) return;

        const timeout = setTimeout(() => {
            const params = new URLSearchParams(searchParams);

            if (searchTerm) {
                params.set("name", searchTerm);
            } else {
                params.delete("name");
            }

            params.set("page", "1");
            setSearchParams(params, { replace: true });
        }, 500);

        return () => clearTimeout(timeout);
    }, [name, urlName, searchParams, setSearchParams]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (key, value) => {
        const nextDateFrom = key === "dateFrom" ? value : dateFrom;
        const nextDateTo = key === "dateTo" ? value : dateTo;

        if (nextDateFrom && nextDateTo && nextDateFrom > nextDateTo) {
            setDateError("Početni datum ne može biti nakon završnog datuma.");
            return;
        }

        setDateError("");

        const params = new URLSearchParams(searchParams);

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        params.set("page", "1");
        setSearchParams(params);
    };

    // Promjena sortiranja
    const handleSortChange = (value) => {
        const [field, direction] = value.split(":");
        const params = new URLSearchParams(searchParams);

        params.set("sortBy", field);
        params.set("sortDir", direction);
        params.set("page", "1");

        setSearchParams(params);
    };

    const handleResetFilters = () => {
        setName("");
        setDateError("");
        setSearchParams({ page: "1" });
    };

    const hasFilters =
        name !== "" ||
        hallId !== "" ||
        status !== "" ||
        dateFrom !== "" ||
        dateTo !== "" ||
        sortBy !== "localDateTime" ||
        sortDir !== "asc";

    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 space-y-4">
            <div>
                <h2 className="text-sm font-semibold text-theatre-text">
                    Pretraživanje i filtriranje
                </h2>
                <p className="text-xs text-theatre-muted mt-1">
                    Filtrirajte izvedbe prema nazivu, dvorani, statusu ili datumu.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-4 items-center">
                {/* Naziv predstave */}
                <TextField
                    size="small"
                    fullWidth
                    label="Pretraži izvedbe"
                    placeholder="Naziv predstave"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaSearch className="text-theatre-muted" />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={filterFieldStyles}
                />

                {/* Dvorana */}
                <FormControl fullWidth size="small" sx={filterFieldStyles}>
                    <InputLabel id="performance-hall-filter">
                        Dvorana
                    </InputLabel>
                    <Select
                        labelId="performance-hall-filter"
                        label="Dvorana"
                        value={
                            (halls || []).some(
                                (hall) => String(hall.hallId) === hallId
                            ) ? hallId : ""
                        }
                        onChange={(e) => handleFilterChange("hallId", e.target.value)}
                        MenuProps={menuProps}
                    >
                        <MenuItem value="">Sve dvorane</MenuItem>
                        {(halls || []).map((hall) => (
                            <MenuItem key={hall.hallId} value={String(hall.hallId)}>
                                {hall.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* Status izvedbe */}
                <FormControl fullWidth size="small" sx={filterFieldStyles}>
                    <InputLabel id="performance-status-filter">
                        Status izvedbe
                    </InputLabel>
                    <Select
                        labelId="performance-status-filter"
                        label="Status izvedbe"
                        value={status}
                        onChange={(e) => handleFilterChange("status", e.target.value)}
                        MenuProps={menuProps}
                    >
                        <MenuItem value="">Svi statusi</MenuItem>
                        <MenuItem value="DRAFT">Nacrt</MenuItem>
                        <MenuItem value="PUBLISHED">Objavljeno</MenuItem>
                        <MenuItem value="SOLD_OUT">Rasprodano</MenuItem>
                        <MenuItem value="FINISHED">Završeno</MenuItem>
                    </Select>
                </FormControl>

                {/* Sortiranje */}
                <FormControl fullWidth size="small" sx={filterFieldStyles}>
                    <InputLabel id="performance-sort-filter">
                        Sortiranje
                    </InputLabel>
                    <Select
                        labelId="performance-sort-filter"
                        label="Sortiranje"
                        value={`${sortBy}:${sortDir}`}
                        onChange={(e) => handleSortChange(e.target.value)}
                        MenuProps={menuProps}
                    >
                        <MenuItem value="localDateTime:asc">
                            Datum – uzlazno
                        </MenuItem>
                        <MenuItem value="localDateTime:desc">
                            Datum – silazno
                        </MenuItem>
                        <MenuItem value="showName:asc">
                            Naziv – A do Ž
                        </MenuItem>
                        <MenuItem value="showName:desc">
                            Naziv – Ž do A
                        </MenuItem>
                        <MenuItem value="price:asc">
                            Cijena – od najniže
                        </MenuItem>
                        <MenuItem value="price:desc">
                            Cijena – od najviše
                        </MenuItem>
                    </Select>
                </FormControl>

                {/* Početni datum */}
                <PerformanceDateInput
                    id="dateFrom"
                    label="Datum izvedbe od"
                    value={dateFrom}
                    onChange={(value) =>
                        handleFilterChange("dateFrom", value)
                    }
                />

                {/* Završni datum */}
                <PerformanceDateInput
                    id="dateTo"
                    label="Datum izvedbe do"
                    value={dateTo}
                    onChange={(value) =>
                        handleFilterChange("dateTo", value)
                    }
                />

                {/* Poništavanje filtera */}
                <div className="sm:col-span-2 flex justify-end">
                    <Button
                        variant="outlined"
                        startIcon={<FaUndo size={13} />}
                        onClick={handleResetFilters}
                        disabled={!hasFilters && !dateError}
                        sx={{
                            whiteSpace: "nowrap",
                            minHeight: 40,
                            textTransform: "none",
                            borderRadius: "8px",
                            borderColor: "#475569",
                            color: "#cbd5e1",
                            "&:hover": {
                                borderColor: "#64748b",
                                backgroundColor: "#334155",
                            },
                            "&.Mui-disabled": {
                                color: "#64748b",
                                borderColor: "#334155",
                            },
                        }}
                    >
                        Poništi filtere
                    </Button>
                </div>
            </div>

            {dateError && (
                <Alert
                    severity="warning"
                    sx={{
                        backgroundColor: "rgba(250, 204, 21, 0.08)",
                        border: "1px solid rgba(250, 204, 21, 0.25)",
                        color: "#fde68a",
                        borderRadius: "8px",
                        "& .MuiAlert-icon": {
                            color: "#facc15",
                        },
                    }}
                >
                    {dateError}
                </Alert>
            )}
        </div>
    );
};

export default AdminPerformanceFilter;