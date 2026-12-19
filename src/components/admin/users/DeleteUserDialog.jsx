import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Alert,
    CircularProgress,
} from "@mui/material";
import { FaTrash } from "react-icons/fa";

import {
    formatRegistrationDate,
    getAccountAge,
    isOldUnverifiedAccount,
} from "../../helper/userDateUtils";

const DeleteUserDialog = ({
    open,
    setOpen,
    user,
    onConfirm,
    isDeleting = false,
}) => {
    const handleClose = () => {
        if (!isDeleting) {
            setOpen(false);
        }
    };

    const accountAge = getAccountAge(user?.createdAt);

    const isOldUnverified = isOldUnverifiedAccount(
        user?.createdAt,
        user?.emailVerified
    );

    const isBlocked = user?.blocked === true;
    const isVerified = user?.emailVerified === true;

    const isRegularUser =
        user?.roles?.length === 1 &&
        user.roles.includes("ROLE_USER");

    const canDelete =
        !!user &&
        user.protectedAccount === false &&
        isRegularUser &&
        typeof user.emailVerified === "boolean" &&
        typeof user.blocked === "boolean" &&
        (!isVerified || isBlocked);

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
        error: {
            backgroundColor: "rgba(239,68,68,0.08)",
            color: "#fca5a5",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: "12px",
            fontSize: "14px",
            lineHeight: 1.7,
            "& .MuiAlert-icon": {
                color: "#f87171",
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
            maxWidth="xs"
            aria-labelledby="delete-user-dialog-title"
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
                id="delete-user-dialog-title"
                component="div"
                sx={{
                    padding: "20px 24px",
                    borderBottom: "1px solid #334155",
                }}
            >
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center shrink-0 w-11 h-11 rounded-xl border bg-red-500/10 border-red-500/20 text-red-400">
                        <FaTrash size={18} />
                    </div>

                    <h2 className="text-lg font-bold font-montserrat text-theatre-text">
                        Brisanje korisnika
                    </h2>
                </div>
            </DialogTitle>

            {/* Sadržaj */}
            <DialogContent
                sx={{
                    padding: "24px",
                    "&.MuiDialogContent-root": {
                        paddingTop: "24px",
                    },
                }}
            >
                <div className="flex flex-col gap-5">
                    <p className="text-sm leading-6 text-slate-300">
                        Jeste li sigurni da želite trajno obrisati korisnika{" "}
                        <strong className="text-theatre-text break-words">
                            {user?.userName}
                        </strong>?
                    </p>

                    {/* Podaci korisnika */}
                    <div className="bg-theatre-bg border border-theatre-border rounded-xl p-4 space-y-4">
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

                        {/* Verifikacija i status */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-theatre-border">
                            <div>
                                <p className="text-xs text-theatre-muted mb-2">
                                    Verifikacija e-maila
                                </p>

                                {typeof user?.emailVerified === "boolean" ? (
                                    <span
                                        className={`inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-semibold ${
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
                        </div>
                    </div>

                    {/* Upozorenja */}
                    {isOldUnverified && (
                        <Alert
                            severity="warning"
                            sx={alertStyles.warning}
                        >
                            Korisnički račun nije verificiran ni nakon
                            šest mjeseci od registracije.
                        </Alert>
                    )}

                    {user?.protectedAccount && (
                        <Alert
                            severity="info"
                            sx={alertStyles.info}
                        >
                            Zaštićeni korisnički račun nije moguće obrisati.
                        </Alert>
                    )}

                    {user && !user.protectedAccount && !isRegularUser && (
                        <Alert
                            severity="info"
                            sx={alertStyles.info}
                        >
                            Administratoru je potrebno prvo promijeniti
                            korisničku ulogu.
                        </Alert>
                    )}

                    {isRegularUser && isVerified && !isBlocked && (
                        <Alert
                            severity="info"
                            sx={alertStyles.info}
                        >
                            Verificiranog korisnika potrebno je blokirati
                            prije brisanja.
                        </Alert>
                    )}

                    {canDelete && isVerified && isBlocked && (
                        <Alert
                            severity="warning"
                            sx={alertStyles.warning}
                        >
                            Korisnički račun je verificiran i blokiran.
                            Brisanje je moguće samo ako korisnik nema
                            povezane poslovne podatke.
                        </Alert>
                    )}

                    {canDelete && (
                        <Alert
                            severity="error"
                            sx={alertStyles.error}
                        >
                            Brisanje korisničkog računa trajna je radnja
                            koju nije moguće poništiti.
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
                    variant="outlined"
                    onClick={handleClose}
                    disabled={isDeleting}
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
                    variant="contained"
                    onClick={onConfirm}
                    disabled={isDeleting || !canDelete}
                    startIcon={
                        isDeleting ? (
                            <CircularProgress size={17} color="inherit" />
                        ) : (
                            <FaTrash size={14} />
                        )
                    }
                    sx={{
                        backgroundColor: "#dc2626",
                        color: "#ffffff",
                        borderRadius: "8px",
                        textTransform: "none",
                        fontWeight: 600,
                        padding: "9px 18px",
                        boxShadow: "none",
                        "&:hover": {
                            backgroundColor: "#b91c1c",
                            boxShadow: "none",
                        },
                        "&.Mui-disabled": {
                            backgroundColor: "#334155",
                            color: "#94a3b8",
                        },
                    }}
                >
                    {isDeleting ? "Brisanje..." : "Obriši korisnika"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteUserDialog;