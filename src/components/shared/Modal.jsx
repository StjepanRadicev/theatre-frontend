import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { RxCross1 } from "react-icons/rx";

const Modal = ({ open, setOpen, children, title = "", dark = false }) => {
    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            className="relative z-50"
        >
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ease-in-out data-closed:opacity-0"
            />

            <div className="fixed inset-0 overflow-hidden">
                <div className="pointer-events-none absolute inset-y-0 right-0 flex max-w-full sm:pl-10">
                    <DialogPanel
                        transition
                        className="pointer-events-auto w-screen max-w-[800px] transform transition duration-300 ease-in-out data-closed:translate-x-full"
                    >
                        <div className={`flex h-full flex-col shadow-2xl border-l ${
                            dark
                                ? "bg-theatre-bg border-theatre-border text-theatre-text"
                                : "bg-white border-slate-200 text-slate-800"
                        }`}>
                            {/* Zaglavlje */}
                            <div className={`flex shrink-0 items-center justify-between gap-4 px-5 sm:px-8 py-6 border-b ${
                                dark
                                    ? "bg-theatre-navbar border-theatre-border"
                                    : "bg-slate-50 border-slate-200"
                            }`}>
                                <div className="border-l-4 border-theatre-primary pl-4">
                                    <DialogTitle className="font-montserrat font-bold text-xl sm:text-2xl">
                                        {title}
                                    </DialogTitle>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label="Zatvori prozor"
                                    className={`shrink-0 flex items-center justify-center w-10 h-10 rounded-lg transition-colors cursor-pointer ${
                                        dark
                                            ? "text-theatre-muted hover:bg-theatre-hover hover:text-white"
                                            : "text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                                    }`}
                                >
                                    <RxCross1 size={20} />
                                </button>
                            </div>

                            {/* Sadržaj */}
                            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-8 py-6">
                                {children}
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default Modal;