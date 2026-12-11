import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
    formatRegistrationDate,
    getAccountAge,
    isOldUnverifiedAccount,
} from "../../helper/userDateUtils";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormHelperText,
    Button,
    Alert,
    CircularProgress,
} from "@mui/material";

const UpdateUserForm = ({
    open,
    setOpen,
    user,
    onConfirm,
    isProcessing = false,
}) => {

    const {
        control,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isDirty },
    } = useForm({
        defaultValues: {
            role: "",
        },
    });

    useEffect(() => {
        if (open && user) {
            reset({
                role: user.roles?.[0] ?? "",
            });
        }
    }, [open, user, reset]);

    const selectedRole = watch("role");

    const isAdmin = user?.roles?.includes("ROLE_ADMIN") === true;

    const isBlocked = user?.blocked === true;

    const isVerified = user?.emailVerified === true;

    const canBecomeAdmin = isVerified && !isBlocked;


   const handleClose = () => {
        if (isProcessing) return;

        reset();
        setOpen(false);
    };

    const handleUpdate = async (data) => {
            if (!user || user.protectedAccount || isProcessing || !isDirty) {
                return;
            }

            await onConfirm(data.role);
        };

    const accountAge = getAccountAge(user?.createdAt);

    const isOldUnverified = isOldUnverifiedAccount(
        user?.createdAt,
        user?.emailVerified
    );

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle className="font-semibold">
                Ažuriranje korisnika
            </DialogTitle>

            <form onSubmit={handleSubmit(handleUpdate)}>

                <DialogContent dividers>

                    <div className="flex flex-col gap-5 py-2">

                        <TextField
                            label="Korisničko ime"
                            value={user?.userName ?? ""}
                            fullWidth
                            size="small"
                            disabled
                        />

                        <TextField
                            label="E-mail adresa"
                            value={user?.email ?? ""}
                            fullWidth
                            size="small"
                            disabled
                        />

                        <div className="bg-slate-50 border border-slate-200 rounded-md p-3">

                            <div className="flex items-center justify-between">

                                <span className="text-sm text-slate-700">
                                    Datum registracije
                                </span>

                                <span className="text-sm font-medium">
                                    {formatRegistrationDate(user?.createdAt)}
                                </span>

                            </div>

                            {accountAge && (
                                <div className="flex items-center justify-between mt-2">

                                    <span className="text-sm text-slate-700">
                                        Starost računa
                                    </span>

                                    <span className={`text-sm font-medium ${
                                        isOldUnverified
                                            ? "text-amber-600"
                                            : "text-slate-600"
                                    }`}>
                                        {accountAge}
                                    </span>

                                </div>
                            )}

                        </div>

                        {/* Status verifikacije */}
                        <div className="flex items-center justify-between">

                            <span className="text-sm text-slate-700">
                                Verifikacija e-mail adrese
                            </span>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    user?.emailVerified
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                            >
                                {user?.emailVerified
                                    ? "Verificiran"
                                    : "Nije verificiran"}
                            </span>

                        </div>

                        {/* Status korisničkog računa */}
                        <div className="flex items-center justify-between">

                            <span className="text-sm text-slate-700">
                                Status korisničkog računa
                            </span>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    isBlocked
                                        ? "bg-red-100 text-red-700"
                                        : "bg-green-100 text-green-700"
                                }`}
                            >
                                {isBlocked ? "Blokiran" : "Aktivan"}
                            </span>

                        </div>

                        {/* Odabir korisničke uloge */}
                        <Controller
                            name="role"
                            control={control}
                            rules={{
                                required: "Odaberite korisničku ulogu*",
                            }}
                            render={({ field }) => (
                                <FormControl
                                    fullWidth
                                    size="small"
                                    error={!!errors.role}
                                    disabled={isProcessing || user?.protectedAccount}
                                >
                                    <InputLabel id="user-role-label">
                                        Korisnička uloga
                                    </InputLabel>

                                    <Select
                                        {...field}
                                        labelId="user-role-label"
                                        label="Korisnička uloga"
                                    >
                                        <MenuItem value="ROLE_USER">
                                            Korisnik
                                        </MenuItem>

                                        <MenuItem
                                            value="ROLE_ADMIN"
                                            disabled={!isAdmin && !canBecomeAdmin}
                                        >
                                            Administrator
                                        </MenuItem>
                                    </Select>

                                    {!isAdmin && !isVerified && (
                                        <FormHelperText>
                                            Neverificiranom korisniku nije moguće dodijeliti
                                            administratorsku ulogu.
                                        </FormHelperText>
                                    )}

                                    {!isAdmin && isVerified && isBlocked && (
                                        <FormHelperText>
                                            Korisnika je potrebno odblokirati prije dodjele
                                            administratorske uloge.
                                        </FormHelperText>
                                    )}

                                    {errors.role && (
                                        <FormHelperText>
                                            {errors.role.message}
                                        </FormHelperText>
                                    )}

                                </FormControl>
                            )}
                        />

                        {selectedRole === "ROLE_ADMIN" && !isAdmin && (
                            <Alert severity="warning">
                                Korisniku dodjeljujete administratorske ovlasti.
                            </Alert>
                        )}

                        {selectedRole === "ROLE_USER" && isAdmin && (
                            <Alert severity="warning">
                                Korisniku uklanjate administratorske ovlasti.
                            </Alert>
                        )}

                        {isBlocked && (
                            <Alert severity="info">
                                Korisnički račun je blokiran. Promjena korisničke
                                uloge ne utječe na status blokiranja računa.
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
                        onClick={handleClose}
                        variant="outlined"
                        disabled={isProcessing}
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
                            user?.protectedAccount
                        }
                        startIcon={
                            isProcessing
                                ? <CircularProgress size={18} color="inherit" />
                                : null
                        }
                    >
                        {isProcessing ? "Ažuriranje..." : "Ažuriraj"}
                    </Button>

                </DialogActions>

            </form>

        </Dialog>
    );
};

export default UpdateUserForm;