import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { AiOutlineVideoCameraAdd } from "react-icons/ai";
import { FaCalendarAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { adminPerformanceTableColumn } from "../../helper/tableColumn";
import {
    useDashboardPerformanceFilter,
    buildPerformanceQueryParams,
} from "../../../hooks/usePerformanceFilter";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../../shared/Loader";
import Modal from "../../shared/Modal";
import AddPerformanceForm from "./AddPerformanceForm";
import ImageUploadForm from "./ImageUploadForm";
import ErrorMessage from "../../shared/ErrorMessage";
import AdminPerformanceFilter from "./AdminPerformanceFilter";
import toast from "react-hot-toast";
import { deletePerformance } from "../../../store/actions";
import { hrHR } from "@mui/x-data-grid/locales";

const dataGridStyles = {
    backgroundColor: "#1e293b",
    color: "#f8fafc",
    border: "1px solid #334155",
    borderRadius: "12px",
    fontFamily: "Montserrat, sans-serif",
    fontSize: "13px",
    "--DataGrid-containerBackground": "#0f172a",
    "--DataGrid-rowBorderColor": "#334155",
    "& .MuiDataGrid-columnHeaders": {
        backgroundColor: "#0f172a",
        borderBottom: "1px solid #334155",
    },
    "& .MuiDataGrid-columnHeader": {
        backgroundColor: "#0f172a",
        color: "#cbd5e1",
    },
    "& .MuiDataGrid-columnHeaderTitle": {
        fontWeight: 600,
    },
    "& .MuiDataGrid-cell": {
        borderColor: "#334155",
    },
    "& .MuiDataGrid-row:hover": {
        backgroundColor: "#334155",
    },
    "& .MuiDataGrid-row.Mui-selected": {
        backgroundColor: "rgba(37, 99, 235, 0.12)",
    },
    "& .MuiDataGrid-footerContainer": {
        backgroundColor: "#0f172a",
        borderTop: "1px solid #334155",
    },
    "& .MuiTablePagination-root": {
        color: "#94a3b8",
        fontFamily: "Montserrat, sans-serif",
    },
    "& .MuiIconButton-root": {
        color: "#94a3b8",
    },
    "& .MuiIconButton-root:hover": {
        color: "#f8fafc",
        backgroundColor: "rgba(148, 163, 184, 0.1)",
    },
    "& .MuiIconButton-root.Mui-disabled": {
        color: "#475569",
    },
    "& .MuiDataGrid-columnSeparator": {
        color: "#334155",
    },
    "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
        outline: "1px solid #3b82f6",
    },
    "& .MuiDataGrid-overlay": {
        backgroundColor: "#1e293b",
        color: "#94a3b8",
    },
};

const AdminPerformances = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { pathname, search: locationSearch } = useLocation();

    const { performances, pagination } = useSelector((state) => state.performances);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    const [selectedPerformance, setSelectedPerformance] = useState(null);
    const [openUpdateModal, setOpenUpdateModal] = useState(false);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openImageUploadModal, setOpenImageUploadModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [performanceToDelete, setPerformanceToDelete] = useState(null);

    useDashboardPerformanceFilter();

    const tableRecords = (performances || []).map((item) => ({
        id: item.performanceId,
        showId: item.showId,
        showName: item.showName,
        showDescription: item.showDescription,
        categoryName: item.categoryName,
        hallId: item.hallId,
        hallName: item.hallName,
        image: item.image,
        price: item.price,
        specialPrice: item.specialPrice,
        discount: item.discount,
        totalSeats: item.totalSeats,
        availableSeats: item.availableSeats,
        unavailableSeats: item.totalSeats - item.availableSeats,
        localDateTime: item.localDateTime,
        status: item.status,
        isAvailable: Number(item.availableSeats) > 0,
    }));

    const handleEdit = (performance) => {
        if (performance.status === "FINISHED" || performance.status === "SOLD_OUT") {
            toast.error(
                "Završenu ili rasprodanu izvedbu nije moguće ažurirati.",
                { duration: 6000 }
            );
            return;
        }

        if (Number(performance.unavailableSeats) > 0) {
            toast.error(
                "Ažuriranje nije moguće jer postoje prodane ulaznice ili privremeno zauzeta sjedala.",
                { duration: 6000 }
            );
            return;
        }

        setSelectedPerformance(performance);
        setOpenUpdateModal(true);
    };

    const handleDelete = (performance) => {
        if (performance.status !== "DRAFT") {
            toast.error("Brisanje je dopušteno samo za izvedbe u statusu skice.");
            return;
        }

        setPerformanceToDelete(performance);
        setOpenDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        if (!performanceToDelete) return;

        dispatch(
            deletePerformance(
                toast,
                performanceToDelete.id,
                setOpenDeleteModal,
                buildPerformanceQueryParams(searchParams)
            )
        );
    };

    const handlePerformanceView = (performance) => {
        navigate(`/admin/performances/${performance.id}/details`, {
            state: {
                returnSearch: locationSearch,
            },
        });
    };

    const handleImageUpload = (performance) => {
        setSelectedPerformance(performance);
        setOpenImageUploadModal(true);
    };

    const handlePaginationChange = (paginationModel) => {
        const page = paginationModel.page + 1;
        const params = new URLSearchParams(searchParams);
        params.set("page", page.toString());
        navigate(`${pathname}?${params.toString()}`);
    };

    const emptyPerformance = !performances || performances.length === 0;

    return (
        <div className="space-y-6">
            {/* Zaglavlje */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="border-l-4 border-theatre-primary pl-4">
                    <h1 className="text-3xl font-bold text-theatre-text">
                        Sve izvedbe
                    </h1>
                    <p className="text-sm text-theatre-muted mt-2">
                        Pregled, kreiranje i upravljanje izvedbama kazališta.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setSelectedPerformance(null);
                        setOpenAddModal(true);
                    }}
                    className="flex items-center justify-center gap-2 bg-theatre-primary hover:bg-theatre-primary-hover text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors cursor-pointer"
                >
                    <AiOutlineVideoCameraAdd size={20} />
                    Kreiraj izvedbu
                </button>
            </div>

            {/* Filteri */}
            <AdminPerformanceFilter />

            {/* Prikaz izvedbi */}
            {isLoading ? (
                <Loader text="Učitavanje izvedbi..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : emptyPerformance ? (
                <div className="flex flex-col items-center justify-center bg-theatre-surface border border-theatre-border rounded-xl py-14 px-5 text-center">
                    <div className="w-20 h-20 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-full mb-5">
                        <FaCalendarAlt size={32} className="text-blue-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-theatre-text">
                        Nema pronađenih izvedbi
                    </h2>
                    <p className="text-sm text-theatre-muted mt-2">
                        Nema izvedbi koje odgovaraju zadanim kriterijima.
                    </p>
                </div>
            ) : (
                <section className="bg-theatre-surface border border-theatre-border rounded-xl p-4 sm:p-5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div>
                            <h2 className="text-lg font-semibold text-theatre-text">
                                Popis izvedbi
                            </h2>
                            <p className="text-xs text-theatre-muted mt-1">
                                Upravljanje terminima, cijenama i dostupnošću sjedala.
                            </p>
                        </div>
                        <span className="text-sm text-theatre-muted bg-theatre-bg border border-theatre-border rounded-lg px-3 py-2">
                            Broj rezultata: {pagination?.totalElements ?? 0}
                        </span>
                    </div>

                    <div className="w-full min-w-0">
                        <DataGrid
                            rows={tableRecords}
                            columns={adminPerformanceTableColumn(
                                handleEdit,
                                handleImageUpload,
                                handlePerformanceView,
                                handleDelete
                            )}
                            loading={isLoading}
                            paginationMode="server"
                            rowCount={pagination?.totalElements || 0}
                            paginationModel={{
                                page: Math.max(0, Number(searchParams.get("page") || 1) - 1),
                                pageSize: pagination?.pageSize || 10,
                            }}
                            onPaginationModelChange={handlePaginationChange}
                            disableRowSelectionOnClick
                            disableColumnResize
                            pageSizeOptions={[pagination?.pageSize || 10]}
                            rowHeight={52}
                            columnHeaderHeight={52}
                            localeText={{
                                ...hrHR.components.MuiDataGrid.defaultProps.localeText,
                                noRowsLabel: "Nema izvedbi",
                            }}
                            pagination
                            slotProps={{
                                pagination: {
                                    showFirstButton: true,
                                    showLastButton: true,
                                },
                            }}
                            sx={dataGridStyles}
                        />
                    </div>
                </section>
            )}

            {/* Dodavanje i ažuriranje izvedbe */}
            <Modal
                dark
                open={openUpdateModal || openAddModal}
                setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
                title={openUpdateModal ? "Ažuriranje izvedbe" : "Dodaj izvedbu"}
            >
                <AddPerformanceForm
                    setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
                    performance={selectedPerformance}
                    update={openUpdateModal}
                />
            </Modal>

            {/* Dodavanje fotografije */}
            <Modal
                dark
                open={openImageUploadModal}
                setOpen={setOpenImageUploadModal}
                title="Dodaj fotografiju izvedbe"
            >
                <ImageUploadForm
                    setOpen={setOpenImageUploadModal}
                    performance={selectedPerformance}
                />
            </Modal>

            {/* Potvrda brisanja */}
            <Modal
                dark
                open={openDeleteModal}
                setOpen={setOpenDeleteModal}
                title="Potvrda brisanja"
            >
                <div className="space-y-6">
                    <div className="bg-theatre-surface border border-theatre-border rounded-xl p-5 space-y-4">
                        <p className="text-sm text-slate-300">
                            Jeste li sigurni da želite obrisati sljedeću izvedbu?
                        </p>
                        <div className="bg-theatre-bg border border-theatre-border rounded-lg p-4 space-y-3">
                            <div>
                                <p className="text-xs text-theatre-muted">Naziv predstave</p>
                                <p className="text-lg font-semibold text-theatre-text mt-1">
                                    {performanceToDelete?.showName}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-theatre-muted">Dvorana</p>
                                <p className="text-sm font-medium text-theatre-text mt-1">
                                    {performanceToDelete?.hallName || "—"}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-theatre-muted">Početak izvedbe</p>
                                <p className="text-sm font-medium text-theatre-text mt-1">
                                    {performanceToDelete?.localDateTime
                                        ? new Date(performanceToDelete.localDateTime).toLocaleString("hr-HR", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })
                                        : "—"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                        <p className="text-sm font-semibold text-red-400 mb-1">
                            Trajno brisanje izvedbe
                        </p>
                        <p className="text-sm text-slate-300">
                            Ovu radnju nije moguće poništiti.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 border-t border-theatre-border pt-5">
                        <button
                            type="button"
                            onClick={() => setOpenDeleteModal(false)}
                            className="px-5 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm font-medium hover:bg-theatre-hover transition-colors cursor-pointer"
                        >
                            Odustani
                        </button>
                        <button
                            type="button"
                            onClick={handleConfirmDelete}
                            className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                            Obriši izvedbu
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminPerformances;