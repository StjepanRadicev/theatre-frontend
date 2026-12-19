import { useEffect, useState, forwardRef  } from "react";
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
import { fetchDropdownShows } from "../../../store/actions";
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

const OrderDateInput = ({ id, label, value, onChange }) => {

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


const OrderFilter = () => {
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const { dropdownShows } = useSelector((state) => state.shows);

    const urlSearch = searchParams.get("search") || "";
    const showId = searchParams.get("showId") || "";
    const dateFrom = searchParams.get("dateFrom") || "";
    const dateTo = searchParams.get("dateTo") || "";

    const [search, setSearch] = useState(urlSearch);
    const [dateError, setDateError] = useState("");

    // Dohvaćanje predstava
    useEffect(() => {
        dispatch(fetchDropdownShows());
    }, [dispatch]);

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setSearch(urlSearch);
    }, [urlSearch]);

    // Debounce tekstualnog pretraživanja
    useEffect(() => {
        const searchTerm = search.trim();

        if (searchTerm === urlSearch) return;

        const timeout = setTimeout(() => {
            setSearchParams((previous) => {
                const params = new URLSearchParams(previous);

                if (searchTerm) {
                    params.set("search", searchTerm);
                } else {
                    params.delete("search");
                }

                params.set("page", "1");
                return params;
            }, { replace: true });
        }, 500);

        return () => clearTimeout(timeout);
    }, [search, urlSearch, setSearchParams]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (name, value) => {
        const nextDateFrom = name === "dateFrom" ? value : dateFrom;
        const nextDateTo = name === "dateTo" ? value : dateTo;

        if (nextDateFrom && nextDateTo && nextDateFrom > nextDateTo) {
            setDateError("Početni datum ne može biti nakon završnog datuma.");
            return;
        }

        setDateError("");

        setSearchParams((previous) => {
            const params = new URLSearchParams(previous);

            if (value) {
                params.set(name, value);
            } else {
                params.delete(name);
            }

            params.set("page", "1");
            return params;
        });
    };

    const handleResetFilters = () => {
        setSearch("");
        setDateError("");
        setSearchParams({ page: "1" });
    };

    const hasFilters =
        search !== "" ||
        showId !== "" ||
        dateFrom !== "" ||
        dateTo !== "";

    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 space-y-4">
            <div>
                <h2 className="text-sm font-semibold text-theatre-text">
                    Pretraživanje i filtriranje
                </h2>
                {/* <p className="text-xs text-theatre-muted mt-1">
                    Filtrirajte kupnje prema korisniku, predstavi ili datumu kupnje.
                </p> */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-[1.5fr_1.2fr_1fr_1fr_auto] gap-4 items-center">
                {/* Pretraživanje korisnika */}
                <TextField
                    size="small"
                    fullWidth
                    label="Pretraži kupnje"
                    placeholder="Korisničko ime ili e-mail"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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

                {/* Filter prema predstavi */}
                <FormControl fullWidth size="small" sx={filterFieldStyles}>
                    <InputLabel id="order-show-filter">
                        Predstava
                    </InputLabel>
                    <Select
                        labelId="order-show-filter"
                        label="Predstava"
                        value={
                            showId && dropdownShows?.some(
                                (show) => String(show.showId) === showId
                            ) ? showId : ""
                        }
                        onChange={(e) => handleFilterChange("showId", e.target.value)}
                        MenuProps={menuProps}
                    >
                        <MenuItem value="">Sve predstave</MenuItem>
                        {(dropdownShows || []).map((show) => (
                            <MenuItem key={show.showId} value={String(show.showId)}>
                                {show.showName}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

               {/* Početni datum */}
<OrderDateInput
    id="dateFrom"
    label="Datum kupnje od"
    value={dateFrom}
    onChange={(value) =>
        handleFilterChange("dateFrom", value)
    }
/>

{/* Završni datum */}
<OrderDateInput
    id="dateTo"
    label="Datum kupnje do"
    value={dateTo}
    onChange={(value) =>
        handleFilterChange("dateTo", value)
    }
/>

                {/* Poništavanje filtera */}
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

export default OrderFilter;