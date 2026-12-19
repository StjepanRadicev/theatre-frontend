import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    FormHelperText,
    Button,
    ThemeProvider,
    createTheme,
} from "@mui/material";
import { FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
    addPerformanceFromDashboard,
    fetchAllHall,
    fetchDropdownShows,
    updatePerformanceFromDashboard,
} from "../../../store/actions";
import InputField from "../../shared/inputField";
import Spinners from "../../shared/Spinners";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import "dayjs/locale/hr";

const darkTheme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#3b82f6" },
        background: {
            default: "#0f172a",
            paper: "#1e293b",
        },
        text: {
            primary: "#f8fafc",
            secondary: "#94a3b8",
        },
        divider: "#334155",
        error: { main: "#f87171" },
    },
    typography: {
        fontFamily: "Montserrat, sans-serif",
        fontSize: 13,
        button: {
            textTransform: "none",
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: "#1e293b",
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#475569",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#64748b",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#3b82f6",
                    },
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#f87171",
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },
    },
});

const menuProps = {
    disableScrollLock: true,
    PaperProps: {
        sx: {
            border: "1px solid #334155",
        },
    },
};

const defaultValues = {
    showId: "",
    hallId: "",
    price: "",
    discount: "",
    localDateTime: "",
    status: "DRAFT",
};

const AddPerformanceForm = ({ setOpen, performance, update = false }) => {
    const [loader, setLoader] = useState(false);
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();

    const { dropdownShows } = useSelector((state) => state.shows);
    const halls = useSelector((state) => state.halls?.halls ?? []);

    const {
        register,
        control,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm({
        mode: "onTouched",
        defaultValues,
    });

    useEffect(() => {
        dispatch(fetchDropdownShows());
        dispatch(fetchAllHall());
    }, [dispatch]);

    useEffect(() => {
        if (update && performance) {
            reset({
                showId: performance.showId ?? "",
                hallId: performance.hallId ?? "",
                price: performance.price ?? "",
                discount: performance.discount ?? "",
                localDateTime: performance.localDateTime
                    ? performance.localDateTime.slice(0, 16)
                    : "",
                status: performance.status ?? "DRAFT",
            });
        } else {
            reset(defaultValues);
        }
    }, [update, performance, reset]);

    const isStatusLocked =
        performance?.status === "FINISHED" ||
        performance?.status === "SOLD_OUT";

    const isHallLocked = update && performance?.status !== "DRAFT";
   
    
    const savePerformancehandler = (data) => {
        const queryString = new URLSearchParams({
            pageNumber: String(
                Math.max(0, Number(searchParams.get("page") || 1) - 1)
            ),
        }).toString();

        if (!update) {
            dispatch(
                addPerformanceFromDashboard(
                    data,
                    toast,
                    reset,
                    setLoader,
                    setOpen,
                    queryString
                )
            );
        } else {
            const sendData = {
                ...data,
                hallId: isHallLocked ? performance.hallId : data.hallId,
                id: performance.id,
            };

            dispatch(
                updatePerformanceFromDashboard(
                    sendData,
                    toast,
                    reset,
                    setLoader,
                    setOpen,
                    queryString
                )
            );
        }
    };

    return (
        <ThemeProvider theme={darkTheme}>
            <form className="space-y-6 py-3" onSubmit={handleSubmit(savePerformancehandler)}>
                {/* Uvjeti brisanja */}
                {update && (
                    <div className="flex items-start gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                        <FaInfoCircle size={19} className="text-blue-400 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="text-sm font-semibold text-blue-400 mb-1">
                                Uvjeti brisanja izvedbe
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                Brisanje izvedbe moguće je samo ako je izvedba u statusu
                                <strong className="text-theatre-text"> „Nacrt” </strong>
                                i nema prodanih ulaznica ni privremeno zauzetih sjedala.
                            </p>
                        </div>
                    </div>
                )}

                {/* Osnovni podaci */}
                <section className="space-y-4">
                    <div>
                        <h3 className="text-sm font-semibold text-theatre-text">
                            Osnovni podaci
                        </h3>
                        <p className="text-xs text-theatre-muted mt-1">
                            Odaberite predstavu i dvoranu u kojoj će se održati izvedba.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Controller
                            name="showId"
                            control={control}
                            rules={{ required: "Odaberite predstavu*" }}
                            render={({ field }) => (
                                <FormControl fullWidth size="small" error={!!errors.showId}>
                                    <InputLabel id="show-label">Predstava</InputLabel>
                                    <Select
                                        {...field}
                                        labelId="show-label"
                                        label="Predstava"
                                        MenuProps={menuProps}
                                    >
                                        {(dropdownShows || []).map((show) => (
                                            <MenuItem key={show.showId} value={show.showId}>
                                                {show.showName}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    {errors.showId && (
                                        <FormHelperText>
                                            {errors.showId.message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )}
                        />

                        <Controller
                            name="hallId"
                            control={control}
                            rules={{ required: "Odaberite dvoranu*" }}
                            render={({ field }) => (
                                <FormControl fullWidth size="small" error={!!errors.hallId}>
                                    <InputLabel id="hall-label">Dvorana</InputLabel>
                                    <Select
                                        {...field}
                                        labelId="hall-label"
                                        label="Dvorana"
                                        disabled={isHallLocked}
                                        MenuProps={menuProps}
                                    >
                                        {halls.map((hall) => (
                                            <MenuItem key={hall.hallId} value={hall.hallId}>
                                                {hall.name}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    {errors.hallId && (
                                        <FormHelperText>
                                            {errors.hallId.message}
                                        </FormHelperText>
                                    )}
                                    {isHallLocked && (
                                        <FormHelperText>
                                            Promjena dvorane moguća je samo u nacrtu.
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )}
                        />
                    </div>

                 

                    {update && (
                        <Controller
                            name="status"
                            control={control}
                            rules={{ required: "Odaberite status*" }}
                            render={({ field }) => (
                                <FormControl fullWidth size="small" error={!!errors.status}>
                                    <InputLabel id="status-label">Status izvedbe</InputLabel>
                                    <Select
                                        {...field}
                                        labelId="status-label"
                                        label="Status izvedbe"
                                        disabled={isStatusLocked}
                                        MenuProps={menuProps}
                                    >
                                        <MenuItem value="DRAFT">Nacrt</MenuItem>
                                        <MenuItem value="PUBLISHED">Objavljeno</MenuItem>
                                    </Select>
                                    {errors.status && (
                                        <FormHelperText>
                                            {errors.status.message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )}
                        />
                    )}
                </section>

                {/* Cijena i popust */}
                <section className="space-y-4 border-t border-theatre-border pt-5">
                    <div>
                        <h3 className="text-sm font-semibold text-theatre-text">
                            Cijena ulaznice
                        </h3>
                        <p className="text-xs text-theatre-muted mt-1">
                            Odredite osnovnu cijenu ulaznice i popust.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InputField
                            dark
                            label="Cijena"
                            required
                            id="price"
                            type="number"
                            inputMode="decimal"
                            suffix="€"
                            message="Polje je obavezno*"
                            register={register}
                            placeholder="Cijena"
                            errors={errors}
                        />
                        <InputField
                            dark
                            label="Popust"
                            required
                            id="discount"
                            type="number"
                            suffix="%"
                            message="Polje je obavezno*"
                            register={register}
                            placeholder="Popust"
                            errors={errors}
                        />
                    </div>
                </section>

                {/* Termin izvedbe */}
                <section className="space-y-4 border-t border-theatre-border pt-5">
                    <div>
                        <h3 className="text-sm font-semibold text-theatre-text">
                            Termin izvedbe
                        </h3>
                        <p className="text-xs text-theatre-muted mt-1">
                            Odaberite datum i vrijeme početka izvedbe.
                        </p>
                    </div>

                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="hr">
                        <Controller
                            name="localDateTime"
                            control={control}
                            rules={{ required: "Polje je obavezno*" }}
                            render={({ field }) => (
                                <DateTimePicker
                                    label="Početak izvedbe"
                                    value={field.value ? dayjs(field.value) : null}
                                    onChange={(newValue) =>
                                        field.onChange(
                                            newValue && newValue.isValid()
                                                ? newValue.format("YYYY-MM-DDTHH:mm:ss")
                                                : ""
                                        )
                                    }
                                    format="DD.MM.YYYY. HH:mm"
                                    ampm={false}
                                    slotProps={{
                                        textField: {
                                            fullWidth: true,
                                            size: "small",
                                            error: !!errors.localDateTime,
                                            helperText: errors.localDateTime?.message,
                                        },
                                        desktopPaper: {
                                            sx: {
                                                border: "1px solid #334155",
                                            },
                                        },
                                        dialog: {
                                            disableScrollLock: true,
                                        },
                                    }}
                                />
                            )}
                        />
                    </LocalizationProvider>
                </section>

                {/* Radnje */}
                <div className="flex flex-wrap justify-end items-center gap-3 border-t border-theatre-border pt-5">
                    <Button
                        type="button"
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        variant="outlined"
                        sx={{
                            color: "#cbd5e1",
                            borderColor: "#475569",
                            padding: "9px 20px",
                            "&:hover": {
                                backgroundColor: "#334155",
                                borderColor: "#64748b",
                            },
                        }}
                    >
                        Odustani
                    </Button>
                    <Button
                        disabled={loader}
                        type="submit"
                        variant="contained"
                        sx={{
                            color: "#ffffff",
                            backgroundColor: "#2563eb",
                            padding: "9px 20px",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#1d4ed8",
                                boxShadow: "none",
                            },
                        }}
                    >
                        {loader ? (
                            <div className="flex gap-2 items-center">
                                <Spinners /> Spremanje...
                            </div>
                        ) : (
                            update ? "Ažuriraj izvedbu" : "Dodaj izvedbu"
                        )}
                    </Button>
                </div>
            </form>
        </ThemeProvider>
    );
};

export default AddPerformanceForm;