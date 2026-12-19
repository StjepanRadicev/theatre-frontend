import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
} from "@headlessui/react";
import { FaClock, FaTheaterMasks, FaTags } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";

export default function ShowViewModal({ open, setOpen, show }) {
    if (!show) return null;

    const {
        showName,
        categoryName,
        duration,
        description,
    } = show;

    return (
        <Dialog
            open={open}
            as="div"
            className="relative z-[1500]"
            onClose={() => setOpen(false)}
        >
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 data-closed:opacity-0"
            />

            <div className="fixed inset-0 w-full overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel
                        transition
                        className="relative w-full max-w-2xl rounded-2xl bg-theatre-surface border border-theatre-border shadow-2xl transition duration-300 ease-out data-closed:scale-95 data-closed:opacity-0"
                    >
                        {/* Zaglavlje */}
                        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-theatre-border">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="flex items-center justify-center shrink-0 w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20">
                                    <FaTheaterMasks
                                        size={23}
                                        className="text-blue-400"
                                    />
                                </div>

                                <DialogTitle
                                    as="h2"
                                    className="text-xl sm:text-2xl font-bold font-montserrat text-theatre-text break-words min-w-0"
                                >
                                    {showName}
                                </DialogTitle>
                            </div>

                            <button
                                type="button"
                                aria-label="Zatvori pregled predstave"
                                onClick={() => setOpen(false)}
                                className="shrink-0 p-2 rounded-lg text-theatre-muted hover:bg-theatre-hover hover:text-white transition-colors duration-200 cursor-pointer"
                            >
                                <RxCross1 size={20} />
                            </button>
                        </div>

                        {/* Sadržaj */}
                        <div className="px-5 sm:px-7 py-6 space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Kategorija */}
                                <div className="flex items-center gap-4 bg-theatre-bg border border-theatre-border rounded-xl p-4">
                                    <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-purple-500/10">
                                        <FaTags
                                            size={18}
                                            className="text-purple-400"
                                        />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs text-theatre-muted mb-1">
                                            Kategorija
                                        </p>
                                        <p className="text-sm font-semibold text-purple-400 break-words">
                                            {categoryName || "—"}
                                        </p>
                                    </div>
                                </div>

                                {/* Trajanje */}
                                <div className="flex items-center gap-4 bg-theatre-bg border border-theatre-border rounded-xl p-4">
                                    <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-blue-500/10">
                                        <FaClock
                                            size={18}
                                            className="text-blue-400"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs text-theatre-muted mb-1">
                                            Trajanje
                                        </p>
                                        <p className="text-sm font-semibold text-theatre-text">
                                            {duration != null
                                                ? `${duration} min`
                                                : "—"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Opis predstave */}
                            <div>
                                <h3 className="text-base font-semibold text-theatre-text mb-3">
                                    Opis predstave
                                </h3>
                                <p className="text-sm leading-7 text-slate-300 whitespace-pre-line break-words">
                                    {description || "Opis predstave nije dostupan."}
                                </p>
                            </div>
                        </div>

                        {/* Podnožje */}
                        <div className="flex justify-end px-5 sm:px-7 py-5 border-t border-theatre-border">
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="px-6 py-2.5 rounded-lg bg-theatre-primary hover:bg-blue-700 text-white text-sm font-semibold transition-colors duration-200 cursor-pointer"
                            >
                                Zatvori
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}