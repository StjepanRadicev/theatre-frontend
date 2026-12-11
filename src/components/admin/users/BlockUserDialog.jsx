import React from "react";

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
        >
            <DialogTitle>

                <div className="flex items-center gap-3">

                    {isBlocked ? (
                        <FaLockOpen className="text-green-600" />
                    ) : (
                        <FaLock className="text-amber-600" />
                    )}

                    <span className="font-semibold">
                        {isBlocked
                            ? "Odblokiranje korisnika"
                            : "Blokiranje korisnika"}
                    </span>

                </div>

            </DialogTitle>

            <DialogContent dividers>

                <div className="flex flex-col gap-4">

                    <p className="text-slate-700">
                        Želite li {isBlocked
                            ? "odblokirati"
                            : "blokirati"} korisnika{" "}

                        <strong>{user?.userName}</strong>?
                    </p>

                    <div className="bg-slate-50 border
                                    border-slate-200 rounded-md p-3">

                        <p className="text-xs text-slate-500">
                            Korisničko ime
                        </p>

                        <p className="font-medium text-slate-800">
                            {user?.userName}
                        </p>

                        <p className="text-xs text-slate-500 mt-3">
                            E-mail adresa
                        </p>

                        <p className="text-sm text-slate-800">
                            {user?.email}
                        </p>

                    </div>

                    {isBlocked ? (
                        <Alert severity="success">
                            {user?.emailVerified
                                ? "Korisniku će ponovno biti omogućen pristup računu i kupnja ulaznica."
                                : "Korisnički račun bit će odblokiran, ali korisnik mora verificirati e-mail adresu prije prijave."}
                        </Alert>
                    ) : (
                        <Alert severity="warning">
                            Korisniku će biti onemogućen pristup
                            računu i kupnja ulaznica.
                            Povijest kupnji ostat će sačuvana.
                        </Alert>
                    )}

                </div>

            </DialogContent>

            <DialogActions
                sx={{
                    justifyContent: "space-between",
                    padding: "16px 24px",
                }}
            >
                <Button
                    variant="outlined"
                    onClick={handleClose}
                    disabled={isProcessing}
                >
                    Odustani
                </Button>

                <Button
                    variant="contained"
                    color={isBlocked ? "success" : "warning"}
                    onClick={onConfirm}
                    disabled={
                        isProcessing ||
                        !user ||
                        user?.protectedAccount ||
                        typeof user?.blocked !== "boolean"
                    }
                    startIcon={
                        isProcessing
                            ? <CircularProgress size={18} color="inherit" />
                            : null
                    }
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