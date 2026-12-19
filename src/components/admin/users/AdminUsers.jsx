import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { hrHR } from "@mui/x-data-grid/locales";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaUsers } from "react-icons/fa";

import Loader from "../../shared/Loader";
import ErrorMessage from "../../shared/ErrorMessage";
import { adminUserTableColumn } from "../../helper/tableColumn";
import {
    useDashboardUserFilter,
    buildUserQueryParams,
} from "../../../hooks/useUserFilter";
import {
    deleteAdminUser,
    dashboardUsersAction,
    updateAdminUserRole,
    updateAdminUserBlockedStatus,
} from "../../../store/actions";
import DeleteUserDialog from "./DeleteUserDialog";
import UpdateUserForm from "./UpdateUserForm";
import BlockUserDialog from "./BlockUserDialog";
import AdminUserFilter from "./AdminUserFilter";

const AdminUsers = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const currentAdminUsername = useSelector(
        (state) => state.auth.user?.username
    );

    const { users, pagination } = useSelector(
        (state) => state.users
    );

    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    const [selectedUser, setSelectedUser] = useState(null);

    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    const [blockDialogOpen, setBlockDialogOpen] = useState(false);
    const [isBlocking, setIsBlocking] = useState(false);

    const isProcessing = isDeleting || isUpdating || isBlocking;

    useDashboardUserFilter();

    const requestedPage = Number(searchParams.get("page"));

    const currentPage =
        Number.isSafeInteger(requestedPage) && requestedPage > 0
            ? requestedPage - 1
            : 0;

    // Osvježavanje korisnika uz zadržavanje filtera
    const refreshUsers = async () => {
        await dispatch(
            dashboardUsersAction(
                buildUserQueryParams(searchParams)
            )
        );
    };

    // Priprema podataka za tablicu
    const tableRecords = (users || []).map((user) => ({
        id: user.userId,
        userName: user.userName,
        email: user.email,
        emailVerified: user.emailVerified,
        roles: user.roles,
        blocked: user.blocked,
        createdAt: user.createdAt,
        protectedAccount: user.protectedAccount,
    }));

    // Paginacija
    const handlePaginationChange = (paginationModel) => {
        if (paginationModel.page === currentPage || isProcessing) {
            return;
        }

        const params = new URLSearchParams(searchParams);
        params.set("page", String(paginationModel.page + 1));

        setSearchParams(params);
    };

    // Pregled kupnji korisnika
    const handleViewOrders = (userId, userName) => {
        const queryString = searchParams.toString();

        navigate(`/admin/users/${userId}/orders`, {
            state: {
                userName,
                returnSearch: queryString ? `?${queryString}` : "",
            },
        });
    };

    // Ažuriranje korisnika
    const handleUpdateUser = (user) => {
        if (user.protectedAccount || isProcessing) return;

        setSelectedUser(user);
        setUpdateDialogOpen(true);
    };

    // Blokiranje i deblokiranje korisnika
    const handleBlockUser = (user) => {
        if (user.protectedAccount || isProcessing) return;

        setSelectedUser(user);
        setBlockDialogOpen(true);
    };

    // Provjera mogućnosti brisanja korisnika
    const canDeleteUser = (user) => {
        if (!user || isProcessing) return false;

        const isRegularUser =
            user.roles?.length === 1 &&
            user.roles.includes("ROLE_USER");

        return (
            user.protectedAccount === false &&
            user.userName !== currentAdminUsername &&
            isRegularUser &&
            typeof user.emailVerified === "boolean" &&
            typeof user.blocked === "boolean" &&
            (!user.emailVerified || user.blocked)
        );
    };

    // Otvaranje potvrde brisanja
    const handleDeleteUser = (user) => {
        if (!canDeleteUser(user)) return;

        setSelectedUser(user);
        setDeleteDialogOpen(true);
    };

    // Potvrda brisanja korisnika
    const handleConfirmDelete = async () => {
        if (!canDeleteUser(selectedUser)) return;

        setIsDeleting(true);

        try {
            const success = await dispatch(
                deleteAdminUser(selectedUser.id)
            );

            if (success) {
                setDeleteDialogOpen(false);
                setSelectedUser(null);

                await refreshUsers();
            }
        } finally {
            setIsDeleting(false);
        }
    };

    // Potvrda promjene korisničke uloge
    const handleConfirmUpdate = async (role) => {
        if (
            !selectedUser ||
            selectedUser.protectedAccount ||
            isProcessing
        ) {
            return;
        }

        setIsUpdating(true);

        try {
            const success = await dispatch(
                updateAdminUserRole(selectedUser.id, role)
            );

            if (success) {
                setUpdateDialogOpen(false);
                setSelectedUser(null);

                await refreshUsers();
            }
        } finally {
            setIsUpdating(false);
        }
    };

    // Potvrda blokiranja ili deblokiranja
    const handleConfirmBlock = async () => {
        if (
            !selectedUser ||
            selectedUser.protectedAccount ||
            isProcessing
        ) {
            return;
        }

        setIsBlocking(true);

        try {
            const success = await dispatch(
                updateAdminUserBlockedStatus(
                    selectedUser.id,
                    !selectedUser.blocked
                )
            );

            if (success) {
                setBlockDialogOpen(false);
                setSelectedUser(null);

                await refreshUsers();
            }
        } finally {
            setIsBlocking(false);
        }
    };

    return (
        <div className="space-y-8 pb-8">
            {/* Zaglavlje */}
            <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="border-l-4 border-theatre-primary pl-4">
                    <h1 className="text-3xl font-bold text-theatre-text">
                        Korisnici
                    </h1>
                    <p className="text-sm text-theatre-muted mt-2">
                        Pregled i upravljanje korisničkim računima.
                    </p>
                </div>

                {!isLoading && !errorMessage && (
                    <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3">
                        <FaUsers
                            size={21}
                            className="text-blue-400"
                        />
                        <span className="text-sm font-medium text-blue-400">
                            Broj korisnika:
                            <span className="font-bold ml-2">
                                {pagination?.totalElements ?? 0}
                            </span>
                        </span>
                    </div>
                )}
            </div>

            {/* Filteri */}
            <AdminUserFilter isProcessing={isProcessing} />

            {/* Prikaz sadržaja */}
            {isLoading ? (
                <Loader text="Učitavanje korisnika..." />
            ) : errorMessage ? (
                <ErrorMessage message={errorMessage} />
            ) : tableRecords.length === 0 ? (
                <div className="flex flex-col items-center justify-center bg-theatre-surface border border-theatre-border rounded-xl py-20 px-5 text-center">
                    <FaUsers
                        size={55}
                        className="text-slate-500 mb-5"
                    />
                    <h2 className="text-xl font-semibold text-theatre-text">
                        Nema pronađenih korisnika
                    </h2>
                    <p className="text-sm text-theatre-muted mt-2">
                        Pokušajte promijeniti kriterije pretraživanja.
                    </p>

                    {currentPage > 0 && (
                        <button
                            type="button"
                            onClick={() =>
                                handlePaginationChange({ page: 0 })
                            }
                            className="mt-5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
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
                            columns={adminUserTableColumn(
                                handleViewOrders,
                                handleUpdateUser,
                                handleBlockUser,
                                handleDeleteUser,
                                currentAdminUsername,
                                isProcessing
                            )}
                            rowHeight={60}
                            columnHeaderHeight={56}
                            paginationMode="server"
                            rowCount={pagination?.totalElements ?? 0}
                            paginationModel={{
                                page: currentPage,
                                pageSize: pagination?.pageSize || 10,
                            }}
                            onPaginationModelChange={
                                handlePaginationChange
                            }
                            disableRowSelectionOnClick
                            disableColumnResize
                            disableColumnMenu
                            pageSizeOptions={[pagination?.pageSize || 10]}
                            pagination
                            autoHeight
                            localeText={{
                                ...hrHR.components.MuiDataGrid
                                    .defaultProps.localeText,
                                noRowsLabel: "Nema korisnika.",
                                noResultsOverlayLabel: "Nema rezultata.",
                            }}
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

            {/* Brisanje korisnika */}
            <DeleteUserDialog
                open={deleteDialogOpen}
                setOpen={setDeleteDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmDelete}
                isDeleting={isDeleting}
            />

            {/* Ažuriranje korisničke uloge */}
            <UpdateUserForm
                open={updateDialogOpen}
                setOpen={setUpdateDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmUpdate}
                isProcessing={isUpdating}
            />

            {/* Blokiranje i deblokiranje korisnika */}
            <BlockUserDialog
                open={blockDialogOpen}
                setOpen={setBlockDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmBlock}
                isProcessing={isBlocking}
            />
        </div>
    );
};

export default AdminUsers;