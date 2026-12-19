import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Alert,
    CircularProgress,
} from "@mui/material";
import { FaUserEdit, FaSave } from "react-icons/fa";
import {
    formatRegistrationDate,
    getAccountAge,
    isOldUnverifiedAccount,
} from "../../helper/userDateUtils";

const UpdateUserForm = ({
    open,
    setOpen,
    user,
    onConfirm,
    isProcessing = false,
}) => {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isDirty },
    } = useForm({
        defaultValues: {
            role: "",
        },
    });

    const isAdmin = user?.roles?.includes("ROLE_ADMIN") === true;
    const isBlocked = user?.blocked === true;
    const isVerified = user?.emailVerified === true;
    const isProtected = user?.protectedAccount === true;

    const currentRole = isAdmin
        ? "ROLE_ADMIN"
        : user?.roles?.includes("ROLE_USER")
            ? "ROLE_USER"
            : "";

    const canBecomeAdmin =
        isVerified && user?.blocked === false;

    const selectedRole = watch("role");

    // Postavljanje trenutačne korisničke uloge
    useEffect(() => {
        if (open && user) {
            reset({
                role: currentRole,
            });
        }
    }, [open, user, currentRole, reset]);

    const accountAge = getAccountAge(user?.createdAt);

    const isOldUnverified = isOldUnverifiedAccount(
        user?.createdAt,
        user?.emailVerified
    );

    const handleClose = () => {
        if (isProcessing) return;

        reset();
        setOpen(false);
    };

    const handleUpdate = async (data) => {
        if (
            !user ||
            isProtected ||
            isProcessing ||
            !isDirty ||
            data.role === currentRole
        ) {
            return;
        }

        if (
            data.role === "ROLE_ADMIN" &&
            !isAdmin &&
            !canBecomeAdmin
        ) {
            return;
        }

        await onConfirm(data.role);
    };

    // Stilovi upozorenja
    const alertStyles = {
        warning: {
            backgroundColor: "rgba(245,158,11,0.08)",
            color: "#fcd34d",
            border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: "12px",
            fontSize: "14px",
            lineHeight: 1.7,
            "& .MuiAlert-icon": {
                color: "#fbbf24",
            },
        },
        info: {
            backgroundColor: "rgba(59,130,246,0.08)",
            color: "#93c5fd",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: "12px",
            fontSize: "14px",
            lineHeight: 1.7,
            "& .MuiAlert-icon": {
                color: "#60a5fa",
            },
        },
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="update-user-dialog-title"
            slotProps={{
                paper: {
                    sx: {
                        backgroundColor: "#1e293b",
                        backgroundImage: "none",
                        color: "#f8fafc",
                        border: "1px solid #334155",
                        borderRadius: "16px",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
                    },
                },
                backdrop: {
                    sx: {
                        backgroundColor: "rgba(0,0,0,0.7)",
                        backdropFilter: "blur(4px)",
                    },
                },
            }}
        >
            {/* Zaglavlje */}
            <DialogTitle
                id="update-user-dialog-title"
                component="div"
                sx={{
                    padding: "20px 24px",
                    borderBottom: "1px solid #334155",
                }}
            >
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center shrink-0 w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                        <FaUserEdit size={22} />
                    </div>

                    <h2 className="text-lg font-bold font-montserrat text-theatre-text">
                        Ažuriranje korisnika
                    </h2>
                </div>
            </DialogTitle>

            <form onSubmit={handleSubmit(handleUpdate)}>
                <DialogContent
                    sx={{
                        padding: "24px",
                    }}
                >
                    <div className="flex flex-col gap-5">
                        {/* Osnovni podaci korisnika */}
                        <div className="bg-theatre-bg border border-theatre-border rounded-xl p-5 space-y-4">
                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    Korisničko ime
                                </p>
                                <p className="text-sm font-semibold text-theatre-text break-words">
                                    {user?.userName || "—"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-theatre-muted mb-1">
                                    E-mail adresa
                                </p>
                                <p className="text-sm font-medium text-slate-200 break-all">
                                    {user?.email || "—"}
                                </p>
                            </div>

                            {/* Registracija i starost računa */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-theatre-border">
                                <div>
                                    <p className="text-xs text-theatre-muted mb-1">
                                        Datum registracije
                                    </p>
                                    <p className="text-sm font-medium text-slate-200">
                                        {formatRegistrationDate(user?.createdAt)}
                                    </p>
                                </div>

                                {accountAge && (
                                    <div>
                                        <p className="text-xs text-theatre-muted mb-1">
                                            Starost računa
                                        </p>
                                        <p
                                            className={`text-sm font-semibold ${
                                                isOldUnverified
                                                    ? "text-amber-400"
                                                    : "text-slate-200"
                                            }`}
                                        >
                                            {accountAge}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Statusi računa */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-theatre-border">
                                <div>
                                    <p className="text-xs text-theatre-muted mb-2">
                                        Verifikacija
                                    </p>

                                    {typeof user?.emailVerified === "boolean" ? (
                                        <span
                                            className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-semibold ${
                                                isVerified
                                                    ? "bg-green-500/10 text-green-400 border-green-500/20"
                                                    : "bg-red-500/10 text-red-400 border-red-500/20"
                                            }`}
                                        >
                                            {isVerified
                                                ? "Verificiran"
                                                : "Nije verificiran"}
                                        </span>
                                    ) : (
                                        <span className="text-theatre-muted">
                                            —
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <p className="text-xs text-theatre-muted mb-2">
                                        Status računa
                                    </p>

                                    {typeof user?.blocked === "boolean" ? (
                                        <span
                                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${
                                                isBlocked
                                                    ? "bg-red-500/10 text-red-400 border-red-500/20"
                                                    : "bg-green-500/10 text-green-400 border-green-500/20"
                                            }`}
                                        >
                                            <span
                                                className={`w-2 h-2 rounded-full ${
                                                    isBlocked
                                                        ? "bg-red-400"
                                                        : "bg-green-400"
                                                }`}
                                            />
                                            {isBlocked ? "Blokiran" : "Aktivan"}
                                        </span>
                                    ) : (
                                        <span className="text-theatre-muted">
                                            —
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <p className="text-xs text-theatre-muted mb-2">
                                        Trenutačna uloga
                                    </p>

                                    {currentRole ? (
                                        <span
                                            className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-semibold ${
                                                isAdmin
                                                    ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                                                    : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                            }`}
                                        >
                                            {isAdmin
                                                ? "Administrator"
                                                : "Korisnik"}
                                        </span>
                                    ) : (
                                        <span className="text-theatre-muted">
                                            —
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Odabir korisničke uloge */}
                        <div>
                            <label
                                htmlFor="user-role"
                                className="block text-sm font-semibold text-slate-200 mb-2"
                            >
                                Korisnička uloga
                            </label>

                            <select
                                id="user-role"
                                disabled={isProcessing || isProtected}
                                {...register("role", {
                                    required: "Odaberite korisničku ulogu.",
                                })}
                                className={`w-full h-12 px-4 rounded-lg border
                                    bg-theatre-bg text-slate-100
                                    text-sm font-medium font-montserrat
                                    outline-none transition-colors duration-200
                                    focus:border-blue-500 focus:ring-2
                                    focus:ring-blue-500/20 cursor-pointer
                                    disabled:opacity-50 disabled:cursor-not-allowed
                                    [color-scheme:dark]
                                    ${
                                        errors.role
                                            ? "border-red-500"
                                            : "border-slate-600 hover:border-slate-500"
                                    }`}
                            >
                                <option value="" disabled>
                                    Odaberite korisničku ulogu
                                </option>

                                <option
                                    value="ROLE_USER"
                                    className="bg-theatre-surface text-slate-100"
                                >
                                    Korisnik
                                </option>

                                <option
                                    value="ROLE_ADMIN"
                                    disabled={!isAdmin && !canBecomeAdmin}
                                    className="bg-theatre-surface text-slate-100"
                                >
                                    Administrator
                                </option>
                            </select>

                            {errors.role && (
                                <p className="text-sm text-red-400 mt-2">
                                    {errors.role.message}
                                </p>
                            )}

                            {!isAdmin && !isVerified && (
                                <p className="text-sm text-amber-400 mt-2 leading-6">
                                    Neverificiranom korisniku nije moguće
                                    dodijeliti administratorsku ulogu.
                                </p>
                            )}

                            {!isAdmin && isVerified && isBlocked && (
                                <p className="text-sm text-amber-400 mt-2 leading-6">
                                    Korisnika je potrebno odblokirati prije
                                    dodjele administratorske uloge.
                                </p>
                            )}
                        </div>

                        {/* Upozorenja */}
                        {selectedRole === "ROLE_ADMIN" && !isAdmin && (
                            <Alert
                                severity="warning"
                                sx={alertStyles.warning}
                            >
                                Korisniku dodjeljujete administratorske
                                ovlasti.
                            </Alert>
                        )}

                        {selectedRole === "ROLE_USER" && isAdmin && (
                            <Alert
                                severity="warning"
                                sx={alertStyles.warning}
                            >
                                Korisniku uklanjate administratorske
                                ovlasti.
                            </Alert>
                        )}

                        {isBlocked && isAdmin && selectedRole === "ROLE_USER" && (
                            <Alert
                                severity="info"
                                sx={alertStyles.info}
                            >
                                Korisnički račun je blokiran. Promjena
                                korisničke uloge ne utječe na status
                                blokiranja računa.
                            </Alert>
                        )}

                        {isProtected && (
                            <Alert
                                severity="info"
                                sx={alertStyles.info}
                            >
                                Zaštićenom korisničkom računu nije moguće
                                promijeniti korisničku ulogu.
                            </Alert>
                        )}
                    </div>
                </DialogContent>

                {/* Gumbi */}
                <DialogActions
                    sx={{
                        justifyContent: "space-between",
                        padding: "20px 24px",
                        borderTop: "1px solid #334155",
                        gap: 1,
                        flexWrap: "wrap",
                    }}
                >
                    <Button
                        type="button"
                        onClick={handleClose}
                        variant="outlined"
                        disabled={isProcessing}
                        sx={{
                            color: "#cbd5e1",
                            borderColor: "#475569",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                            padding: "9px 18px",
                            "&:hover": {
                                backgroundColor: "#334155",
                                borderColor: "#64748b",
                                color: "#ffffff",
                            },
                            "&.Mui-disabled": {
                                color: "#64748b",
                                borderColor: "#334155",
                            },
                        }}
                    >
                        Odustani
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={
                            !isDirty ||
                            isProcessing ||
                            !user ||
                            isProtected ||
                            selectedRole === currentRole ||
                            (
                                selectedRole === "ROLE_ADMIN" &&
                                !isAdmin &&
                                !canBecomeAdmin
                            )
                        }
                        startIcon={
                            isProcessing ? (
                                <CircularProgress size={18} color="inherit" />
                            ) : (
                                <FaSave size={15} />
                            )
                        }
                        sx={{
                            backgroundColor: "#2563eb",
                            color: "#ffffff",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontWeight: 600,
                            padding: "9px 18px",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#1d4ed8",
                                boxShadow: "none",
                            },
                            "&.Mui-disabled": {
                                backgroundColor: "#334155",
                                color: "#94a3b8",
                                border: "1px solid #475569",
                            },
                        }}
                    >
                        {isProcessing
                            ? "Ažuriranje..."
                            : "Ažuriraj"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default UpdateUserForm;