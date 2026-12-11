import React from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Alert,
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

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
        >
            <DialogTitle>

                <div className="flex items-center gap-3">

                    <FaTrash className="text-red-600" />

                    <span className="font-semibold">
                        Brisanje korisnika
                    </span>

                </div>

            </DialogTitle>

            <DialogContent dividers>

                <div className="flex flex-col gap-4">

                    <p className="text-slate-700">
                        Jeste li sigurni da želite trajno
                        obrisati korisnika{" "}
                        <strong>{user?.userName}</strong>?
                    </p>

                    <div className="bg-slate-50 border border-slate-200 rounded-md p-3">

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

                        <p className="text-xs text-slate-500 mt-3">
                            Datum registracije
                        </p>

                        <p className="text-sm text-slate-800">
                            {formatRegistrationDate(user?.createdAt)}
                        </p>

                        {accountAge && (
                            <>
                                <p className="text-xs text-slate-500 mt-3">
                                    Starost računa
                                </p>

                                <p className={`text-sm font-medium ${
                                    isOldUnverified
                                        ? "text-amber-600"
                                        : "text-slate-800"
                                }`}>
                                    {accountAge}
                                </p>
                            </>
                        )}

                        <p className="text-xs text-slate-500 mt-3 mb-1">
                            Verifikacija e-mail adrese
                        </p>

                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user?.emailVerified
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}>
                            {user?.emailVerified
                                ? "Verificiran"
                                : "Nije verificiran"}
                        </span>

                        <p className="text-xs text-slate-500 mt-3 mb-1">
                            Status korisničkog računa
                        </p>

                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            isBlocked
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                        }`}>
                            {isBlocked ? "Blokiran" : "Aktivan"}
                        </span>


                    </div>

                    {isOldUnverified && (
                        <Alert severity="warning">
                            Korisnički račun nije verificiran ni nakon
                            šest mjeseci od registracije.
                        </Alert>
                    )}

                    {user?.protectedAccount && (
                        <Alert severity="info">
                            Zaštićeni korisnički račun nije moguće obrisati.
                        </Alert>
                    )}

                    {user && !user.protectedAccount && !isRegularUser && (
                        <Alert severity="info">
                            Administratoru je potrebno prvo promijeniti
                            korisničku ulogu.
                        </Alert>
                    )}

                    {isRegularUser && isVerified && !isBlocked && (
                        <Alert severity="info">
                            Verificiranog korisnika potrebno je blokirati
                            prije brisanja.
                        </Alert>
                    )}

                    {canDelete && isVerified && isBlocked && (
                        <Alert severity="warning">
                            Korisnički račun je verificiran i blokiran.
                            Brisanje je moguće samo ako korisnik nema
                            povezane poslovne podatke.
                        </Alert>
                    )}

                    {canDelete && (
                        <Alert severity="error">
                            Brisanje korisničkog računa trajna je
                            radnja koju nije moguće poništiti.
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
                    disabled={isDeleting}
                >
                    Odustani
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={onConfirm}
                    disabled={isDeleting || !canDelete}
                >
                    {isDeleting
                        ? "Brisanje..."
                        : "Obriši korisnika"}
                </Button>

            </DialogActions>

        </Dialog>
    );
};

export default DeleteUserDialog;