import { useState } from "react";
import Sidebar from "../shared/Sidebar";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, TransitionChild } from "@headlessui/react";
import { RxCross1 } from "react-icons/rx";
import { Outlet } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">
            {/* Mobilni sidebar */}
            <Dialog open={sidebarOpen} onClose={() => setSidebarOpen(false)} className="relative z-50 xl:hidden">
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ease-linear data-closed:opacity-0"
                />
                <div className="fixed inset-0 flex">
                    <DialogPanel
                        transition
                        className="relative mr-16 flex w-full max-w-72 flex-1 transform transition duration-300 ease-in-out data-closed:-translate-x-full"
                    >
                        <DialogTitle className="sr-only">
                            Administratorski izbornik
                        </DialogTitle>
                        <TransitionChild>
                            <div className="absolute left-full top-0 flex w-16 justify-center pt-5 transition-opacity duration-300 ease-in-out data-closed:opacity-0">
                                <button
                                    type="button"
                                    onClick={() => setSidebarOpen(false)}
                                    className="p-2.5 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                                >
                                    <span className="sr-only">Zatvori izbornik</span>
                                    <RxCross1 size={22} />
                                </button>
                            </div>
                        </TransitionChild>
                        <Sidebar />
                    </DialogPanel>
                </div>
            </Dialog>

            {/* Desktop sidebar */}
            <aside className="hidden xl:fixed xl:top-16 xl:bottom-0 xl:z-40 xl:flex xl:w-72 xl:flex-col border-r border-theatre-border bg-theatre-navbar">
                <Sidebar />
            </aside>

            {/* Glavni sadržaj */}
            <div className="xl:pl-72 min-h-screen">
                <header className="sticky top-0 z-30 flex xl:hidden items-center gap-4 bg-theatre-navbar border-b border-theatre-border px-4 py-4">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 rounded-lg text-theatre-muted hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer"
                    >
                        <span className="sr-only">Otvori izbornik</span>
                        <FaBars size={22} />
                    </button>
                    <div className="h-6 w-px bg-theatre-border" />
                    <span className="text-sm font-semibold text-theatre-text">
                        Administratorski panel
                    </span>
                </header>

                <main className="min-w-0">
                    <div className="max-w-[1800px] mx-auto p-4 sm:p-6 xl:p-8">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;