import {
    FaShoppingBag,
    FaEdit,
    FaLock,
    FaLockOpen,
    FaTrash,
    FaImage,
    FaEye,
    FaShieldAlt
} from "react-icons/fa";

import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";


import {
    formatRegistrationDate,
    getAccountAge,
    isOldUnverifiedAccount,
} from "./userDateUtils";

export const adminShowTableColumn = (
    handleEdit,
    handleShowView,
    handleDelete
) => [
    {
        field: "showName",
        headerName: "Naziv predstave",
        flex: 1,
        minWidth: 180,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <Tooltip title={params.value || ""} arrow>
                <span className="block truncate font-semibold text-theatre-text">
                    {params.value || "—"}
                </span>
            </Tooltip>
        ),
    },
    {
        field: "duration",
        headerName: "Trajanje",
        width: 130,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <span className="text-slate-300 font-medium tabular-nums">
                {params.value != null
                    ? `${params.value} min`
                    : "—"}
            </span>
        ),
    },
    {
        field: "description",
        headerName: "Opis",
        flex: 2,
        minWidth: 250,
        headerAlign: "center",
        align: "left",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <Tooltip
                title={params.value || ""}
                arrow
                placement="top"
                slotProps={{
                    tooltip: {
                        sx: {
                            backgroundColor: "#0f172a",
                            color: "#e2e8f0",
                            border: "1px solid #334155",
                            borderRadius: "10px",
                            padding: "14px",
                            fontSize: "13px",
                            lineHeight: 1.7,
                            maxWidth: 400,
                            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                        },
                    },
                    arrow: {
                        sx: {
                            color: "#0f172a",
                        },
                    },
                }}
            >
                <span className="block w-full truncate text-theatre-muted">
                    {params.value || "—"}
                </span>
            </Tooltip>
        ),
    },
    {
        field: "categoryName",
        headerName: "Kategorija",
        width: 160,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            params.value ? (
                <Tooltip title={params.value} arrow>
                    <span className="inline-block max-w-full truncate align-middle bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg px-3 py-1 text-xs leading-5 font-semibold">
                        {params.value}
                    </span>
                </Tooltip>
            ) : (
                <span className="text-theatre-muted">—</span>
            )
        ),
    },
    {
        field: "action",
        headerName: "Radnje",
        width: 140,
        headerAlign: "center",
        align: "center",
        editable: false,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <div className="flex items-center justify-center gap-1 h-full">
                {/* Pregled predstave */}
                <Tooltip title="Pregled predstave" arrow>
                    <IconButton
                        size="small"
                        aria-label="Pregled predstave"
                        onClick={() => handleShowView(params.row)}
                        sx={{
                            color: "#60a5fa",
                            borderRadius: "8px",
                            padding: "8px",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                backgroundColor: "rgba(59,130,246,0.15)",
                                color: "#93c5fd",
                            },
                        }}
                    >
                        <FaEye size={16} />
                    </IconButton>
                </Tooltip>

                {/* Ažuriranje predstave */}
                <Tooltip title="Ažuriraj predstavu" arrow>
                    <IconButton
                        size="small"
                        aria-label="Ažuriraj predstavu"
                        onClick={() => handleEdit(params.row)}
                        sx={{
                            color: "#c084fc",
                            borderRadius: "8px",
                            padding: "8px",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                backgroundColor: "rgba(168,85,247,0.15)",
                                color: "#d8b4fe",
                            },
                        }}
                    >
                        <FaEdit size={16} />
                    </IconButton>
                </Tooltip>

                {/* Brisanje predstave */}
                <Tooltip title="Obriši predstavu" arrow>
                    <IconButton
                        size="small"
                        aria-label="Obriši predstavu"
                        onClick={() => handleDelete(params.row)}
                        sx={{
                            color: "#f87171",
                            borderRadius: "8px",
                            padding: "8px",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                backgroundColor: "rgba(239,68,68,0.15)",
                                color: "#fca5a5",
                            },
                        }}
                    >
                        <FaTrash size={16} />
                    </IconButton>
                </Tooltip>
            </div>
        ),
    },
];




const performanceStatusConfig = {
    DRAFT: {
        label: "Nacrt",
        style: "bg-slate-500/10 text-slate-300 border-slate-500/30",
    },
    PUBLISHED: {
        label: "Objavljeno",
        style: "bg-green-500/10 text-green-400 border-green-500/20",
    },
    SOLD_OUT: {
        label: "Rasprodano",
        style: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    },
    FINISHED: {
        label: "Završeno",
        style: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
};

const actionButtonStyles = (color) => ({
    color,
    borderRadius: "7px",
    padding: "7px",
    "&:hover": {
        color,
        backgroundColor: `${color}20`,
    },
    "&.Mui-disabled": {
        color: "#475569",
    },
});

export const adminPerformanceTableColumn = (
    handleEdit,
    handleImageUpload,
    handlePerformanceView,
    handleDelete
) => [
    {
        sortable: false,
        disableColumnMenu: true,
        field: "showName",
        headerName: "Naziv predstave",
        flex: 1.5,
        minWidth: 180,
        headerAlign: "center",
        align: "center",
        cellClassName: "font-medium",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "hallName",
        headerName: "Dvorana",
        flex: 1,
        minWidth: 150,
        headerAlign: "center",
        align: "center",
        cellClassName: "text-theatre-muted",
        renderCell: (params) => params.value || "—",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "price",
        headerName: "Cijena (€)",
        width: 100,
        headerAlign: "center",
        align: "center",
        cellClassName: "font-semibold tabular-nums",
        valueFormatter: (value) =>
            value == null ? "—" : Number(value).toFixed(2),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "discount",
        headerName: "Popust (%)",
        width: 100,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => (
            <div className="flex items-center justify-center h-full">
                {Number(params.value) > 0 ? (
                    <span className="bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg px-2.5 py-1 text-xs font-semibold leading-normal">
                        -{params.value} %
                    </span>
                ) : (
                    <span className="text-theatre-muted">0 %</span>
                )}
            </div>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "localDateTime",
        headerName: "Početak izvedbe",
        width: 175,
        headerAlign: "center",
        align: "center",
        cellClassName: "text-theatre-muted tabular-nums",
        valueFormatter: (value) =>
            value
                ? new Date(value).toLocaleString("hr-HR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                })
                : "—",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "categoryName",
        headerName: "Kategorija",
        width: 130,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => (
            <div className="flex items-center justify-center h-full">
                <span className="bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg px-2.5 py-1 text-xs font-medium leading-normal truncate max-w-full">
                    {params.value || "—"}
                </span>
            </div>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "totalSeats",
        headerName: "Broj sjedala",
        width: 110,
        headerAlign: "center",
        align: "center",
        cellClassName: "tabular-nums",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "availableSeats",
        headerName: "Dostupna sjedala",
        width: 145,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => (
            <span className={`font-semibold tabular-nums ${
                Number(params.value) > 0 ? "text-green-400" : "text-red-400"
            }`}>
                {params.value ?? "—"}
            </span>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "status",
        headerName: "Status",
        width: 125,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => {
            const config = performanceStatusConfig[params.value] || {
                label: params.value || "—",
                style: "bg-slate-500/10 text-slate-300 border-slate-500/30",
            };

            return (
                <div className="flex items-center justify-center h-full">
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold leading-normal ${config.style}`}>
                        {config.label}
                    </span>
                </div>
            );
        },
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "action",
        headerName: "Radnje",
        width: 155,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => {
            const performance = params.row;

            const disableEdit =
                performance.status === "FINISHED" ||
                performance.status === "SOLD_OUT" ||
                Number(performance.unavailableSeats) > 0;

            const disableDelete =
                performance.status !== "DRAFT" ||
                Number(performance.unavailableSeats) > 0;

            return (
                <div className="flex items-center justify-center gap-1 h-full">
                    {/* Pregled izvedbe */}
                    <Tooltip title="Pregled izvedbe" arrow>
                        <IconButton
                            size="small"
                            aria-label="Pregled izvedbe"
                            onClick={() => handlePerformanceView(performance)}
                            sx={actionButtonStyles("#60a5fa")}
                        >
                            <FaEye size={16} />
                        </IconButton>
                    </Tooltip>

                    {/* Ažuriranje izvedbe */}
                    <Tooltip title={disableEdit ? "Izvedbu nije moguće ažurirati" : "Ažuriraj izvedbu"} arrow>
                        <span className="inline-flex">
                            <IconButton
                                size="small"
                                aria-label="Ažuriraj izvedbu"
                                disabled={disableEdit}
                                onClick={() => handleEdit(performance)}
                                sx={actionButtonStyles("#94a3b8")}
                            >
                                <FaEdit size={16} />
                            </IconButton>
                        </span>
                    </Tooltip>

                    {/* Fotografija */}
                    <Tooltip title="Uredi fotografiju" arrow>
                        <IconButton
                            size="small"
                            aria-label="Uredi fotografiju"
                            onClick={() => handleImageUpload(performance)}
                            sx={actionButtonStyles("#4ade80")}
                        >
                            <FaImage size={16} />
                        </IconButton>
                    </Tooltip>

                    {/* Brisanje izvedbe */}
                    <Tooltip title={disableDelete ? "Izvedbu nije moguće obrisati" : "Obriši izvedbu"} arrow>
                        <span className="inline-flex">
                            <IconButton
                                size="small"
                                aria-label="Obriši izvedbu"
                                disabled={disableDelete}
                                onClick={() => handleDelete(performance)}
                                sx={actionButtonStyles("#f87171")}
                            >
                                <FaTrash size={16} />
                            </IconButton>
                        </span>
                    </Tooltip>
                </div>
            );
        },
    },
];

export const adminOrderTableColumn = (handleViewOrder) => [
    {
        sortable: false,
        disableColumnMenu: true,
        field: "userName",
        headerName: "Korisničko ime",
        flex: 1,
        minWidth: 140,
        headerAlign: "center",
        align: "center",
        cellClassName: "font-medium",
        renderCell: (params) => params.value || "—",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "email",
        headerName: "E-mail adresa",
        flex: 1.5,
        minWidth: 210,
        headerAlign: "center",
        align: "center",
        cellClassName: "text-theatre-muted",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "showNames",
        headerName: "Predstava",
        flex: 1.5,
        minWidth: 180,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => {
            const names = params.value || [];

            return (
                <Tooltip title={names.join(", ")} arrow>
                    <div className="flex flex-col items-center justify-center h-full w-full leading-normal">
                        <span className="truncate max-w-full font-medium text-theatre-text">
                            {names[0] || "—"}
                        </span>
                        {names.length > 1 && (
                            <span className="text-xs text-blue-400">
                                + još {names.length - 1}
                            </span>
                        )}
                    </div>
                </Tooltip>
            );
        },
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "ticketCount",
        headerName: "Broj ulaznica",
        width: 120,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => (
            <div className="flex items-center justify-center h-full">
                <span className="bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg px-3 py-1 text-xs font-semibold tabular-nums leading-normal">
                    {params.value ?? "—"}
                </span>
            </div>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "orderDate",
        headerName: "Datum kupnje",
        flex: 1,
        minWidth: 170,
        headerAlign: "center",
        align: "center",
        cellClassName: "text-theatre-muted tabular-nums",
        valueFormatter: (value) =>
            value
                ? new Date(value).toLocaleString("hr-HR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                })
                : "—",
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "totalAmount",
        headerName: "Ukupan iznos",
        width: 140,
        headerAlign: "center",
        align: "center",
        cellClassName: "text-green-400 font-semibold tabular-nums",
        valueFormatter: (value) =>
            value == null
                ? "—"
                : Number(value).toLocaleString("hr-HR", {
                    style: "currency",
                    currency: "EUR",
                }),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "actions",
        headerName: "Radnje",
        width: 90,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => (
            <div className="flex items-center justify-center h-full">
                <Tooltip title="Pregled detalja kupnje" arrow>
                    <IconButton
                        size="small"
                        aria-label="Pregled detalja kupnje"
                        onClick={() => handleViewOrder(params.row)}
                        sx={{
                            color: "#60a5fa",
                            backgroundColor: "rgba(59, 130, 246, 0.1)",
                            border: "1px solid rgba(59, 130, 246, 0.2)",
                            borderRadius: "8px",
                            padding: "8px",
                            "&:hover": {
                                color: "#93c5fd",
                                backgroundColor: "rgba(59, 130, 246, 0.2)",
                            },
                        }}
                    >
                        <FaEye size={16} />
                    </IconButton>
                </Tooltip>
            </div>
        ),
    },
];


export const adminUserTableColumn = (
    handleViewOrders,
    handleUpdateUser,
    handleBlockUser,
    handleDeleteUser,
    currentAdminUsername,
    isProcessing = false
) => [
    {
        field: "userName",
        headerName: "Korisničko ime",
        flex: 1,
        minWidth: 160,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <div className="flex items-center justify-center gap-2 h-full min-w-0">
                {params.row.protectedAccount && (
                    <Tooltip
                        title="Zaštićeni administratorski račun"
                        arrow
                    >
                        <span className="inline-flex shrink-0">
                            <FaShieldAlt
                                size={16}
                                className="text-amber-400"
                            />
                        </span>
                    </Tooltip>
                )}

                <Tooltip title={params.value || ""} arrow>
                    <span
                        className={`truncate ${
                            params.row.protectedAccount
                                ? "font-semibold text-amber-400"
                                : "font-medium text-theatre-text"
                        }`}
                    >
                        {params.value || "—"}
                    </span>
                </Tooltip>
            </div>
        ),
    },
    {
        field: "email",
        headerName: "E-mail adresa",
        flex: 1.5,
        minWidth: 220,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
            <Tooltip title={params.value || ""} arrow>
                <span className="block truncate text-slate-300">
                    {params.value || "—"}
                </span>
            </Tooltip>
        ),
    },
    {
        field: "createdAt",
        headerName: "Registriran",
        flex: 1,
        minWidth: 165,
        sortable: false,
        disableColumnMenu: true,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => {
            const accountAge = getAccountAge(params.value);

            const isOldUnverified = isOldUnverifiedAccount(
                params.value,
                params.row.emailVerified
            );

            return (
                <div className="flex flex-col items-center justify-center h-full gap-1">
                    <span className="text-sm font-medium text-slate-200 tabular-nums">
                        {formatRegistrationDate(params.value)}
                    </span>

                    {accountAge && (
                        <span
                            className={`text-xs ${
                                isOldUnverified
                                    ? "text-amber-400 font-semibold"
                                    : "text-theatre-muted"
                            }`}
                        >
                            {accountAge}
                        </span>
                    )}
                </div>
            );
        },
    },
    {
        field: "emailVerified",
        headerName: "Verifikacija",
        flex: 1,
        minWidth: 145,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => {
            if (typeof params.value !== "boolean") {
                return (
                    <span className="text-theatre-muted">
                        —
                    </span>
                );
            }

            return (
                <span
                    className={`px-3 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap ${
                        params.value
                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                >
                    {params.value ? "Verificiran" : "Nije verificiran"}
                </span>
            );
        },
    },
    {
        field: "roles",
        headerName: "Uloga",
        flex: 1,
        minWidth: 150,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => {
            const roleConfig = {
                ROLE_USER: {
                    label: "Korisnik",
                    style: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                },
                ROLE_ADMIN: {
                    label: "Administrator",
                    style: "bg-purple-500/10 text-purple-400 border-purple-500/20",
                },
            };

            if (!params.value?.length) {
                return (
                    <span className="text-theatre-muted">
                        —
                    </span>
                );
            }

            return (
                <div className="flex flex-col items-center justify-center gap-1 h-full">
                    {params.value.map((role) => {
                        const config = roleConfig[role] || {
                            label: role,
                            style: "bg-slate-500/10 text-slate-300 border-slate-500/20",
                        };

                        return (
                            <span
                                key={role}
                                className={`px-3 py-1 rounded-full border text-xs font-semibold leading-4 ${config.style}`}
                            >
                                {config.label}
                            </span>
                        );
                    })}
                </div>
            );
        },
    },
    {
        field: "blocked",
        headerName: "Status",
        flex: 0.8,
        minWidth: 120,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        renderCell: (params) => {
            if (typeof params.value !== "boolean") {
                return (
                    <span className="text-theatre-muted">
                        —
                    </span>
                );
            }

            return (
                <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${
                        params.value
                            ? "bg-red-500/10 text-red-400 border-red-500/20"
                            : "bg-green-500/10 text-green-400 border-green-500/20"
                    }`}
                >
                    <span
                        className={`w-2 h-2 rounded-full ${
                            params.value
                                ? "bg-red-400"
                                : "bg-green-400"
                        }`}
                    />
                    {params.value ? "Blokiran" : "Aktivan"}
                </span>
            );
        },
    },
    {
        field: "actions",
        headerName: "Radnje",
        width: 185,
        headerAlign: "center",
        align: "center",
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => {
            const user = params.row;

            const isProtected = user.protectedAccount === true;

            const isCurrentUser =
                user.userName === currentAdminUsername;

            const isBlocked = user.blocked === true;

            const isVerified = user.emailVerified === true;

            const isRegularUser =
                user.roles?.length === 1 &&
                user.roles.includes("ROLE_USER");

            const disableUpdate =
                isProtected ||
                isCurrentUser ||
                isProcessing;

            const disableBlock =
                isProtected ||
                isCurrentUser ||
                isProcessing ||
                typeof user.blocked !== "boolean";

            const disableDelete =
                user.protectedAccount !== false ||
                isCurrentUser ||
                !isRegularUser ||
                typeof user.emailVerified !== "boolean" ||
                typeof user.blocked !== "boolean" ||
                (isVerified && !isBlocked) ||
                isProcessing;

            const iconStyle = {
                borderRadius: "8px",
                padding: "8px",
                transition: "all 0.2s ease",
                "&.Mui-disabled": {
                    color: "#64748b",
                    opacity: 0.55,
                },
            };

            return (
                <div className="flex items-center justify-center gap-1 h-full">
                    {/* Pregled kupnji */}
                    <Tooltip title="Pregled kupnji" arrow>
                        <IconButton
                            size="small"
                            aria-label="Pregled kupnji"
                            onClick={() =>
                                handleViewOrders(
                                    user.id,
                                    user.userName
                                )
                            }
                            sx={{
                                ...iconStyle,
                                color: "#60a5fa",
                                "&:hover": {
                                    backgroundColor: "rgba(59,130,246,0.15)",
                                    color: "#93c5fd",
                                },
                            }}
                        >
                            <FaShoppingBag size={16} />
                        </IconButton>
                    </Tooltip>

                    {/* Ažuriranje korisničke uloge */}
                    <Tooltip
                        title={
                            isProtected
                                ? "Zaštićeni korisnički račun"
                                : isCurrentUser
                                    ? "Ne možete mijenjati vlastitu korisničku ulogu"
                                    : "Ažuriraj korisničku ulogu"
                        }
                        arrow
                    >
                        <span className="inline-flex">
                            <IconButton
                                size="small"
                                aria-label="Ažuriraj korisničku ulogu"
                                disabled={disableUpdate}
                                onClick={() => handleUpdateUser(user)}
                                sx={{
                                    ...iconStyle,
                                    color: "#c084fc",
                                    "&:hover": {
                                        backgroundColor: "rgba(168,85,247,0.15)",
                                        color: "#d8b4fe",
                                    },
                                }}
                            >
                                <FaEdit size={16} />
                            </IconButton>
                        </span>
                    </Tooltip>

                    {/* Blokiranje i odblokiranje */}
                    <Tooltip
                        title={
                            isProtected
                                ? "Zaštićeni korisnički račun"
                                : isCurrentUser
                                    ? "Ne možete blokirati vlastiti račun"
                                    : typeof user.blocked !== "boolean"
                                        ? "Status računa nije dostupan"
                                        : isBlocked
                                            ? "Odblokiraj korisnika"
                                            : "Blokiraj korisnika"
                        }
                        arrow
                    >
                        <span className="inline-flex">
                            <IconButton
                                size="small"
                                aria-label={
                                    isBlocked
                                        ? "Odblokiraj korisnika"
                                        : "Blokiraj korisnika"
                                }
                                disabled={disableBlock}
                                onClick={() => handleBlockUser(user)}
                                sx={{
                                    ...iconStyle,
                                    color: isBlocked
                                        ? "#4ade80"
                                        : "#fbbf24",
                                    "&:hover": {
                                        backgroundColor: isBlocked
                                            ? "rgba(34,197,94,0.15)"
                                            : "rgba(245,158,11,0.15)",
                                        color: isBlocked
                                            ? "#86efac"
                                            : "#fcd34d",
                                    },
                                }}
                            >
                                {isBlocked
                                    ? <FaLockOpen size={16} />
                                    : <FaLock size={16} />
                                }
                            </IconButton>
                        </span>
                    </Tooltip>

                    {/* Brisanje korisnika */}
                    <Tooltip
                        title={
                            isProtected
                                ? "Zaštićeni korisnički račun"
                                : isCurrentUser
                                    ? "Ne možete obrisati vlastiti račun"
                                    : !isRegularUser
                                        ? "Brisanje je dostupno samo za ulogu korisnika"
                                        : user.protectedAccount !== false ||
                                          typeof user.emailVerified !== "boolean" ||
                                          typeof user.blocked !== "boolean"
                                            ? "Podaci o računu nisu dostupni"
                                            : isVerified && !isBlocked
                                                ? "Verificiranog korisnika potrebno je prvo blokirati"
                                                : "Obriši korisnika"
                        }
                        arrow
                    >
                        <span className="inline-flex">
                            <IconButton
                                size="small"
                                aria-label="Obriši korisnika"
                                disabled={disableDelete}
                                onClick={() => handleDeleteUser(user)}
                                sx={{
                                    ...iconStyle,
                                    color: "#f87171",
                                    "&:hover": {
                                        backgroundColor: "rgba(239,68,68,0.15)",
                                        color: "#fca5a5",
                                    },
                                }}
                            >
                                <FaTrash size={16} />
                            </IconButton>
                        </span>
                    </Tooltip>
                </div>
            );
        },
    },
];