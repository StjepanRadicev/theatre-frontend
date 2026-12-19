import { useRef, useState } from "react";
import { FaCloudUploadAlt, FaImage, FaTrash, FaUndo } from "react-icons/fa";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
    deletePerformanceImageFromDashboard,
    updateProductImageFromDashboard,
} from "../../../store/actions";
import Spinners from "../../shared/Spinners";
import toast from "react-hot-toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const outlinedButtonStyles = {
    color: "#cbd5e1",
    borderColor: "#475569",
    borderRadius: "8px",
    textTransform: "none",
    "&:hover": {
        backgroundColor: "#334155",
        borderColor: "#64748b",
    },
    "&.Mui-disabled": {
        color: "#64748b",
        borderColor: "#334155",
    },
};

const primaryButtonStyles = {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderRadius: "8px",
    textTransform: "none",
    padding: "9px 20px",
    boxShadow: "none",
    "&:hover": {
        backgroundColor: "#1d4ed8",
        boxShadow: "none",
    },
    "&.Mui-disabled": {
        backgroundColor: "#334155",
        color: "#64748b",
    },
};

const deleteButtonStyles = {
    color: "#f87171",
    borderColor: "rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    textTransform: "none",
    "&:hover": {
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        borderColor: "#ef4444",
    },
    "&.Mui-disabled": {
        color: "#64748b",
        borderColor: "#334155",
    },
};

const ImageUploadForm = ({ setOpen, performance }) => {
    const [loader, setLoader] = useState(false);
    const [previewImage, setPreviewImage] = useState(performance?.image || null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const fileInputRef = useRef(null);
    const readerRef = useRef(null);

    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");

    const handleClearImage = () => {
        if (readerRef.current?.readyState === FileReader.LOADING) {
            readerRef.current.abort();
        }

        setPreviewImage(performance?.image || null);
        setSelectedFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const onHandleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (readerRef.current?.readyState === FileReader.LOADING) {
            readerRef.current.abort();
        }

        if (file.size > MAX_FILE_SIZE) {
            toast.error("Fotografija ne smije biti veća od 5 MB.");
            handleClearImage();
            return;
        }

        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
            toast.error("Odaberite fotografiju u JPG, JPEG ili PNG formatu.");
            handleClearImage();
            return;
        }

        setSelectedFile(null);
        setPreviewImage(performance?.image || null);

        const reader = new FileReader();
        readerRef.current = reader;

        reader.onload = () => {
            setPreviewImage(reader.result);
            setSelectedFile(file);
        };

        reader.onerror = () => {
            toast.error("Fotografiju nije moguće učitati.");
            handleClearImage();
        };

        reader.readAsDataURL(file);
    };

    const handleDeleteImage = () => {
        if (!performance?.image) {
            toast.error("Izvedba nema spremljenu fotografiju.");
            return;
        }

        const currentPage = Number(searchParams.get("page") || 1);
        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage - 1));

        setOpenDeleteDialog(false);

        dispatch(
            deletePerformanceImageFromDashboard(
                performance.id,
                toast,
                setLoader,
                setOpen,
                params.toString()
            )
        );
    };

    const addNewImageHandler = (event) => {
        event.preventDefault();

        if (!selectedFile) {
            toast.error("Odaberite fotografiju prije spremanja.");
            return;
        }

        const formData = new FormData();
        formData.append("image", selectedFile);

        const currentPage = Number(searchParams.get("page") || 1);
        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage - 1));

        dispatch(
            updateProductImageFromDashboard(
                formData,
                performance.id,
                toast,
                setLoader,
                setOpen,
                isAdmin,
                params.toString()
            )
        );
    };

    return (
        <div className="py-3">
            <form className="space-y-5" onSubmit={addNewImageHandler}>
                {/* Podaci o izvedbi */}
                <div>
                    <h3 className="text-lg font-semibold text-theatre-text">
                        {performance?.showName || "Fotografija izvedbe"}
                    </h3>
                    <p className="text-sm text-theatre-muted mt-1">
                        Dodajte novu ili zamijenite postojeću fotografiju izvedbe.
                    </p>
                </div>

                {/* Pregled fotografije */}
                <div className="bg-theatre-surface border border-theatre-border rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-theatre-border">
                        <span className="text-sm font-semibold text-theatre-text">
                            Pregled fotografije
                        </span>
                        {previewImage && (
                            <span className={`text-xs font-medium rounded-lg border px-2.5 py-1 ${selectedFile ? "bg-blue-500/10 text-blue-400 border-blue-500/20" : "bg-green-500/10 text-green-400 border-green-500/20"}`}>
                                {selectedFile ? "Novi odabir" : "Spremljena"}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center justify-center h-72 bg-theatre-navbar p-4">
                        {previewImage ? (
                            <img
                                src={previewImage}
                                alt="Pregled fotografije izvedbe"
                                className="w-full h-full object-contain rounded-lg"
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-3 text-theatre-muted">
                                <FaImage size={44} className="text-slate-600" />
                                <p className="text-sm">
                                    Nema spremljene fotografije
                                </p>
                            </div>
                        )}
                    </div>

                    {selectedFile && (
                        <div className="px-4 py-3 border-t border-theatre-border">
                            <p className="text-sm font-medium text-theatre-text truncate">
                                {selectedFile.name}
                            </p>
                            <p className="text-xs text-theatre-muted mt-1">
                                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                        </div>
                    )}
                </div>

                {/* Odabir fotografije */}
                <button
                    type="button"
                    disabled={loader}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 hover:border-blue-400 rounded-xl py-6 px-4 text-blue-400 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FaCloudUploadAlt size={32} />
                    <span className="text-sm font-semibold">
                        {previewImage ? "Odaberi novu fotografiju" : "Odaberi fotografiju"}
                    </span>
                    <span className="text-xs text-theatre-muted">
                        JPG, JPEG ili PNG · Najviše 5 MB
                    </span>
                </button>

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={onHandleImageChange}
                    className="hidden"
                    accept=".jpeg,.jpg,.png"
                    disabled={loader}
                />

                {/* Upravljanje fotografijom */}
                <div className="flex flex-wrap gap-3">
                    {selectedFile && (
                        <Button
                            type="button"
                            variant="outlined"
                            startIcon={<FaUndo size={13} />}
                            disabled={loader}
                            onClick={handleClearImage}
                            sx={outlinedButtonStyles}
                        >
                            Poništi odabir
                        </Button>
                    )}

                    {performance?.image && !selectedFile && (
                        <Button
                            type="button"
                            variant="outlined"
                            startIcon={<FaTrash size={13} />}
                            disabled={loader}
                            onClick={() => setOpenDeleteDialog(true)}
                            sx={deleteButtonStyles}
                        >
                            Obriši fotografiju
                        </Button>
                    )}
                </div>

                {/* Donje radnje */}
                <div className="flex flex-wrap justify-end items-center gap-3 border-t border-theatre-border pt-5">
                    <Button
                        type="button"
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        variant="outlined"
                        sx={{ ...outlinedButtonStyles, padding: "9px 20px" }}
                    >
                        Odustani
                    </Button>
                    <Button
                        disabled={loader || !selectedFile}
                        type="submit"
                        variant="contained"
                        sx={primaryButtonStyles}
                    >
                        {loader ? (
                            <div className="flex items-center gap-2">
                                <Spinners /> Obrada...
                            </div>
                        ) : (
                            "Spremi fotografiju"
                        )}
                    </Button>
                </div>
            </form>

            {/* Potvrda brisanja */}
            <Dialog
                open={openDeleteDialog}
                onClose={() => {
                    if (!loader) setOpenDeleteDialog(false);
                }}
                maxWidth="xs"
                fullWidth
                disableScrollLock
                slotProps={{
                    paper: {
                        sx: {
                            backgroundColor: "#0f172a",
                            backgroundImage: "none",
                            color: "#f8fafc",
                            border: "1px solid #334155",
                            borderRadius: "14px",
                        },
                    },
                }}
            >
                <DialogTitle>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-red-500/10 border border-red-500/20 rounded-lg">
                            <FaTrash className="text-red-400" size={17} />
                        </div>
                        <span className="text-lg font-semibold">
                            Brisanje fotografije
                        </span>
                    </div>
                </DialogTitle>

                <DialogContent>
                    <DialogContentText sx={{ fontSize: "14px", color: "#cbd5e1" }}>
                        Jeste li sigurni da želite trajno obrisati fotografiju ove izvedbe?
                    </DialogContentText>
                    <p className="text-sm text-red-400 bg-red-500/5 border border-red-500/20 rounded-lg p-3 mt-4">
                        Ovu radnju nije moguće poništiti.
                    </p>
                </DialogContent>

                <DialogActions sx={{ padding: "16px 24px", gap: 1 }}>
                    <Button
                        variant="outlined"
                        disabled={loader}
                        onClick={() => setOpenDeleteDialog(false)}
                        sx={outlinedButtonStyles}
                    >
                        Odustani
                    </Button>
                    <Button
                        variant="contained"
                        disabled={loader}
                        onClick={handleDeleteImage}
                        sx={{
                            backgroundColor: "#dc2626",
                            color: "#ffffff",
                            borderRadius: "8px",
                            textTransform: "none",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#b91c1c",
                                boxShadow: "none",
                            },
                            "&.Mui-disabled": {
                                backgroundColor: "#334155",
                                color: "#64748b",
                            },
                        }}
                    >
                        Obriši fotografiju
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default ImageUploadForm;