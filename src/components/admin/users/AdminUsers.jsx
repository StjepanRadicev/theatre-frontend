
import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { FaBoxOpen, FaUser } from "react-icons/fa";

import Loader from "../../shared/Loader";
import { adminUserTableColumn } from "../../helper/tableColumn";
import {
    useDashboardUserFilter,
    buildUserQueryParams,
} from "../../../hooks/useUserFilter";
import DeleteUserDialog from "./DeleteUserDialog";
import {
    deleteAdminUser,
    dashboardUsersAction,
    updateAdminUserRole,
    updateAdminUserBlockedStatus,
} from "../../../store/actions";
import UpdateUserForm from "./UpdateUserForm";
import BlockUserDialog from "./BlockUserDialog";
import ErrorMessage from "../../shared/ErrorMessage";
import AdminUserFilter from "./AdminUserFilter";

 
const AdminUsers = () => {
    const { user } = useSelector((state) => state.auth);
    
    

    const currentAdminUsername = useSelector(
    (state) => state.auth.user?.username
);

    const { users, pagination } = useSelector((state) => state.users);
    const { isLoading, errorMessage } = useSelector(
        (state) => state.errors
    );

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const pathname = useLocation().pathname;

    

    const dispatch = useDispatch();
    const [isDeleting, setIsDeleting] = useState(false);


    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    useDashboardUserFilter();

    const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    const [blockDialogOpen, setBlockDialogOpen] = useState(false);
    const [isBlocking, setIsBlocking] = useState(false);

    const isProcessing = isDeleting || isUpdating || isBlocking;

    const currentPage = Math.max(
        0,
        Number(searchParams.get("page") || 1) - 1
    );

    const refreshUsers = async () => {

        await dispatch(
            dashboardUsersAction(
                buildUserQueryParams(searchParams)
            )
        );
    };

       

    const tableRecords = users?.map((user) => ({
        id: user.userId,
        userName: user.userName,
        email: user.email,
        emailVerified: user.emailVerified,
        roles: user.roles,
        blocked: user.blocked,
        createdAt: user.createdAt,
        protectedAccount: user.protectedAccount,
    })) || [];

    const handlePaginationChange = (paginationModel) => {
        const page = paginationModel.page + 1;

        const params = new URLSearchParams(searchParams);
        params.set("page", page.toString());

        navigate(`${pathname}?${params.toString()}`);
    };


    const handleViewOrders = (userId, userName) => {
        navigate(`/admin/users/${userId}/orders`, {
            state: { userName },
        });
    };

    const handleUpdateUser = (user) => {
        if (user.protectedAccount || isProcessing) return;

        setSelectedUser(user);
        setUpdateDialogOpen(true);
    };

    const handleBlockUser = (user) => {
        if (user.protectedAccount || isProcessing) return;

        setSelectedUser(user);
        setBlockDialogOpen(true);
    };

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

   const handleDeleteUser = (user) => {

        if (!canDeleteUser(user)) return;

        setSelectedUser(user);
        setDeleteDialogOpen(true);
    };
    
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

    
    const handleConfirmUpdate = async (role) => {
        if (!selectedUser || selectedUser.protectedAccount || isProcessing) {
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

    const handleConfirmBlock = async () => {
        if (!selectedUser || selectedUser.protectedAccount || isProcessing) {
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


 


  if (errorMessage && !isLoading) {
    return <ErrorMessage message={errorMessage} />;
}


   return (
        <div>

            <h1 className="text-slate-800 text-3xl text-center font-bold pt-6 pb-6 uppercase">
                Upravljanje korisnicima
            </h1>

            <AdminUserFilter
                isProcessing={isProcessing}
            />

            {isLoading ? (

                <Loader />

            ) : errorMessage ? (

                <ErrorMessage message={errorMessage} />

            ) : (
                <>
                    {tableRecords.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-gray-600 py-10">
                            <FaUser size={50} className="mb-3" />
                            <h2 className="text-2xl font-semibold">
                                Nema pronađenih korisnika
                            </h2>
                        </div>
                    ) : (
                        <div className="max-w-full">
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
                                sx={{
                                    border: "1px solid #e2e8f0",

                                    "& .MuiDataGrid-columnHeaderTitle": {
                                        fontWeight: 600,
                                        color: "#000",
                                    },
                                }}
                                rowHeight={52}
                                columnHeaderHeight={52}
                                loading={isLoading}
                                paginationMode="server"
                                rowCount={pagination?.totalElements ?? 0}
                                paginationModel={{
                                    page: currentPage,
                                    pageSize: pagination?.pageSize || 10,
                                }}
                                onPaginationModelChange={handlePaginationChange}
                                disableRowSelectionOnClick
                                disableColumnResize
                                pageSizeOptions={[10]}
                                pagination
                                localeText={{
                                    noRowsLabel: "Nema korisnika",
                                    noResultsOverlayLabel: "Nema rezultata",
                                    MuiTablePagination: {
                                        labelRowsPerPage: "Redaka po stranici:",
                                        labelDisplayedRows: ({ from, to, count }) =>
                                            `${from}–${to} od ${count}`,
                                    },
                                }}
                                slotProps={{
                                    pagination: {
                                        showFirstButton: true,
                                        showLastButton: true,
                                    },
                                }}
                            />
                        </div>
                    )}
                </>
            )}
            <DeleteUserDialog
                open={deleteDialogOpen}
                setOpen={setDeleteDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmDelete}
                isDeleting={isDeleting}
            />

            <UpdateUserForm
                open={updateDialogOpen}
                setOpen={setUpdateDialogOpen}
                user={selectedUser}
                onConfirm={handleConfirmUpdate}
                isProcessing={isUpdating}
            />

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
