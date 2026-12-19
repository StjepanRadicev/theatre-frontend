import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Alert,
    CircularProgress,
} from "@mui/material";
import { FaLock, FaLockOpen } from "react-icons/fa";

const BlockUserDialog = ({
    open,
    setOpen,
    user,
    onConfirm,
    isProcessing = false,
}) => {
    const isBlocked = user?.blocked === true;

    const handleClose = () => {
        if (!isProcessing) {
            setOpen(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
            aria-labelledby="block-user-dialog-title"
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
                id="block-user-dialog-title"
                component="div"
                sx={{
                    padding: "20px 24px",
                    borderBottom: "1px solid #334155",
                }}
            >
                <div className="flex items-center gap-3">
                    <div
                        className={`flex items-center justify-center shrink-0 w-11 h-11 rounded-xl border ${
                            isBlocked
                                ? "bg-green-500/10 border-green-500/20 text-green-400"
                                : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                        }`}
                    >
                        {isBlocked ? (
                            <FaLockOpen size={19} />
                        ) : (
                            <FaLock size={19} />
                        )}
                    </div>

                    <h2 className="text-lg font-bold font-montserrat text-theatre-text">
                        {isBlocked
                            ? "Odblokiranje korisnika"
                            : "Blokiranje korisnika"}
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
                        Želite li {isBlocked
                            ? "odblokirati"
                            : "blokirati"} korisnika{" "}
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

                        {/* Trenutačni status */}
                        <div className="pt-4 border-t border-theatre-border">
                            <p className="text-xs text-theatre-muted mb-2">
                                Trenutačni status računa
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

                    {/* Obavijest o posljedicama radnje */}
                    {isBlocked ? (
                        <Alert
                            severity="success"
                            sx={{
                                backgroundColor: "rgba(34,197,94,0.08)",
                                color: "#86efac",
                                border: "1px solid rgba(34,197,94,0.2)",
                                borderRadius: "12px",
                                fontSize: "14px",
                                lineHeight: 1.7,
                                "& .MuiAlert-icon": {
                                    color: "#4ade80",
                                },
                            }}
                        >
                            {user?.emailVerified
                                ? "Korisniku će ponovno biti omogućen pristup računu i kupnja ulaznica."
                                : "Korisnički račun bit će odblokiran, ali korisnik mora potvrditi e-mail adresu prije prijave."}
                        </Alert>
                    ) : (
                        <Alert
                            severity="warning"
                            sx={{
                                backgroundColor: "rgba(245,158,11,0.08)",
                                color: "#fcd34d",
                                border: "1px solid rgba(245,158,11,0.2)",
                                borderRadius: "12px",
                                fontSize: "14px",
                                lineHeight: 1.7,
                                "& .MuiAlert-icon": {
                                    color: "#fbbf24",
                                },
                            }}
                        >
                            Korisniku će biti onemogućen pristup računu
                            i kupnja ulaznica. Povijest kupnji ostat će
                            sačuvana.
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
                    variant="contained"
                    onClick={onConfirm}
                    disabled={
                        isProcessing ||
                        !user ||
                        user?.protectedAccount ||
                        typeof user?.blocked !== "boolean"
                    }
                    startIcon={
                        isProcessing ? (
                            <CircularProgress size={17} color="inherit" />
                        ) : isBlocked ? (
                            <FaLockOpen size={14} />
                        ) : (
                            <FaLock size={14} />
                        )
                    }
                    sx={{
                        backgroundColor: isBlocked
                            ? "#15803d"
                            : "#b45309",
                        color: "#ffffff",
                        borderRadius: "8px",
                        textTransform: "none",
                        fontWeight: 600,
                        padding: "9px 18px",
                        boxShadow: "none",
                        "&:hover": {
                            backgroundColor: isBlocked
                                ? "#166534"
                                : "#92400e",
                            boxShadow: "none",
                        },
                        "&.Mui-disabled": {
                            backgroundColor: "#334155",
                            color: "#94a3b8",
                        },
                    }}
                >
                    {isProcessing
                        ? isBlocked
                            ? "Odblokiranje..."
                            : "Blokiranje..."
                        : isBlocked
                            ? "Odblokiraj"
                            : "Blokiraj"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default BlockUserDialog;