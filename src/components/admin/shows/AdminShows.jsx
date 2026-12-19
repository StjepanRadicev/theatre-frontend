import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";
import { useEffect, useState } from "react";
import { AiOutlineVideoCameraAdd } from "react-icons/ai";
import { FaTheaterMasks, FaExclamationTriangle } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Loader from "../../shared/Loader";
import { deleteShow, fetchAllShows } from "../../../store/actions";
import { adminShowTableColumn } from "../../helper/tableColumn";
import ShowViewModal from "../../shared/ShowViewModal";
import Modal from "../../shared/Modal";
import AddShowForm from "./AddShowForm";
import toast from "react-hot-toast";
import ErrorMessage from "../../shared/ErrorMessage";

const AdminShows = () => {
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();

    const { shows, pagination } = useSelector(
        (state) => state.shows
    );

    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    const [selectedShow, setSelectedShow] = useState(null);
    const [openShowViewModal, setOpenShowViewModal] = useState(false);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openUpdateModal, setOpenUpdateModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [showToDelete, setShowToDelete] = useState(null);

    const requestedPage = Number(searchParams.get("page"));

    const currentPage =
        Number.isSafeInteger(requestedPage) && requestedPage > 0
            ? requestedPage - 1
            : 0;

    // Dohvaćanje predstava
    useEffect(() => {
        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage));

        dispatch(fetchAllShows(params.toString()));
    }, [dispatch, currentPage]);

    // Kreiranje predstave
    const handleCreate = () => {
        setSelectedShow(null);
        setOpenAddModal(true);
    };

    // Ažuriranje predstave
    const handleEdit = (show) => {
        setSelectedShow(show);
        setOpenUpdateModal(true);
    };

    // Pregled predstave
    const handleShowView = (show) => {
        setSelectedShow(show);
        setOpenShowViewModal(true);
    };

    // Otvaranje potvrde brisanja
    const handleDelete = (show) => {
        setShowToDelete(show);
        setOpenDeleteModal(true);
    };

    // Potvrda brisanja
    const handleConfirmDelete = () => {
        if (!showToDelete || isLoading) return;

        const params = new URLSearchParams();
        params.set("pageNumber", String(currentPage));

        dispatch(
            deleteShow(
                toast,
                showToDelete.id,
                setOpenDeleteModal,
                params.toString()
            )
        );
    };

    // Priprema podataka za tablicu
    const tableRecords = (shows || []).map((item) => ({
        id: item.showId,
        showName: item.showName,
        duration: item.duration,
        description: item.description,
        categoryName: item.categoryName,
    }));

    // Paginacija
    const handlePaginationChange = (paginationModel) => {
        if (paginationModel.page === currentPage) return;

        const params = new URLSearchParams(searchParams);
        params.set("page", String(paginationModel.page + 1));

        setSearchParams(params);
    };

    const emptyShows = tableRecords.length === 0;
    const setFormOpen = openUpdateModal
        ? setOpenUpdateModal
        : setOpenAddModal;

    return (
        <div className="space-y-8 pb-8">
            {/* Zaglavlje */}
            <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="border-l-4 border-theatre-primary pl-4">
                    <h1 className="text-3xl font-bold text-theatre-text">
                        Predstave
                    </h1>
                    <p className="text-sm text-theatre-muted mt-2">
                        Pregled i upravljanje predstavama.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleCreate}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 bg-theatre-primary hover:bg-blue-700 text-white font-semibold text-sm px-5 py-3 rounded-lg shadow-md transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <AiOutlineVideoCameraAdd size={21} />
                    Kreiraj predstavu
                </button>
            </div>

            {/* Prikaz sadržaja */}
            {isLoading ? (
                <Loader text="Učitavanje predstava..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : emptyShows ? (
                <div className="flex flex-col items-center justify-center bg-theatre-surface border border-theatre-border rounded-xl py-20 px-5 text-center">
                    <FaTheaterMasks
                        size={55}
                        className="text-slate-500 mb-5"
                    />
                    <h2 className="text-xl font-semibold text-theatre-text">
                        Nema pronađenih predstava
                    </h2>
                    <p className="text-sm text-theatre-muted mt-2">
                        {currentPage === 0
                            ? "Kreirajte prvu predstavu."
                            : "Na ovoj stranici nema predstava."}
                    </p>
                    {currentPage > 0 && (
                        <button
                            type="button"
                            onClick={() =>
                                handlePaginationChange({ page: 0 })
                            }
                            className="mt-5 text-blue-400 hover:text-blue-300 cursor-pointer"
                        >
                            Povratak na prvu stranicu
                        </button>
                    )}
                </div>
            ) : (
                <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm overflow-hidden">
                    <div className="w-full overflow-x-auto">
                        <DataGrid
                            className="w-full"
                            rows={tableRecords}
                            columns={adminShowTableColumn(
                                handleEdit,
                                handleShowView,
                                handleDelete
                            )}
                            paginationMode="server"
                            rowCount={pagination?.totalElements || 0}
                            paginationModel={{
                                page: currentPage,
                                pageSize: pagination?.pageSize || 10,
                            }}
                            onPaginationModelChange={handlePaginationChange}
                            disableRowSelectionOnClick
                            disableColumnResize
                            disableColumnMenu
                            pageSizeOptions={[pagination?.pageSize || 10]}
                            rowHeight={60}
                            columnHeaderHeight={56}
                            pagination
                            autoHeight
                            localeText={
                                hrHR.components.MuiDataGrid
                                    .defaultProps.localeText
                            }
                            slotProps={{
                                pagination: {
                                    showFirstButton: true,
                                    showLastButton: true,
                                },
                            }}
                            sx={{
                                backgroundColor: "#1e293b",
                                color: "#cbd5e1",
                                border: "none",
                                borderRadius: "12px",

                                "& .MuiDataGrid-columnHeaders": {
                                    backgroundColor: "#0f172a",
                                    borderBottom: "1px solid #334155",
                                },
                                "& .MuiDataGrid-columnHeader": {
                                    backgroundColor: "#0f172a",
                                    color: "#f8fafc",
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                    fontWeight: 600,
                                    fontSize: "14px",
                                    color: "#f8fafc",
                                },
                                "& .MuiDataGrid-columnSeparator": {
                                    color: "#334155",
                                },
                                "& .MuiDataGrid-cell": {
                                    borderColor: "#334155",
                                    fontSize: "14px",
                                },
                                "& .MuiDataGrid-row": {
                                    backgroundColor: "#1e293b",
                                    transition: "background-color 0.2s ease",
                                },
                                "& .MuiDataGrid-row:hover": {
                                    backgroundColor: "#334155",
                                },
                                "& .MuiDataGrid-footerContainer": {
                                    backgroundColor: "#0f172a",
                                    borderTop: "1px solid #334155",
                                },
                                "& .MuiTablePagination-root": {
                                    color: "#cbd5e1",
                                },
                                "& .MuiTablePagination-actions button": {
                                    color: "#cbd5e1",
                                },
                                "& .MuiTablePagination-actions button:hover": {
                                    backgroundColor: "#334155",
                                },
                                "& .MuiTablePagination-actions button.Mui-disabled": {
                                    color: "#64748b",
                                },
                                "& .MuiDataGrid-overlay": {
                                    backgroundColor: "#1e293b",
                                    color: "#94a3b8",
                                },
                                "& .MuiDataGrid-cell:focus-visible": {
                                    outline: "2px solid #3b82f6",
                                    outlineOffset: "-2px",
                                },
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Pregled predstave */}
            <ShowViewModal
                open={openShowViewModal}
                setOpen={setOpenShowViewModal}
                show={selectedShow}
            />

            {/* Kreiranje i ažuriranje predstave */}
            <Modal
                open={openUpdateModal || openAddModal}
                setOpen={setFormOpen}
                title={
                    openUpdateModal
                        ? "Ažuriranje predstave"
                        : "Kreiranje predstave"
                }
                dark
            >
                <AddShowForm
                    key={openUpdateModal ? selectedShow?.id : "new"}
                    setOpen={setFormOpen}
                    show={openUpdateModal ? selectedShow : null}
                    update={openUpdateModal}
                />
            </Modal>

            {/* Brisanje predstave */}
            <Modal
                open={openDeleteModal}
                setOpen={setOpenDeleteModal}
                title="Brisanje predstave"
                dark
            >
                <div className="space-y-6 py-6">
                    <div className="flex items-start gap-4">
                        <div className="shrink-0 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                            <FaExclamationTriangle
                                size={23}
                                className="text-red-400"
                            />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-theatre-text">
                                Potvrda brisanja
                            </h3>
                            <p className="text-sm text-theatre-muted mt-2">
                                Jeste li sigurni da želite obrisati predstavu
                                <span className="font-semibold text-theatre-text">
                                    {" "}{showToDelete?.showName}
                                </span>?
                            </p>
                        </div>
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                        <p className="text-sm text-amber-400 leading-6">
                            Predstavu je moguće obrisati samo ako nema
                            povezanih izvedbi. Ovu radnju nije moguće
                            poništiti.
                        </p>
                    </div>

                    <div className="flex justify-end gap-3 pt-5 border-t border-theatre-border">
                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={() => setOpenDeleteModal(false)}
                            className="px-5 py-2.5 rounded-lg border border-theatre-border text-slate-300 hover:bg-theatre-hover hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                        >
                            Odustani
                        </button>

                        <button
                            type="button"
                            disabled={isLoading}
                            onClick={handleConfirmDelete}
                            className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Brisanje..." : "Obriši"}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminShows;