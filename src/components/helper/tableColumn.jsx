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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
    {
        field: "duration",
        headerName: "Trajanje (min)",
        width: 140,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
    {
        field: "description",
        headerName: "Opis",
        flex: 2,
        minWidth: 250,
        headerAlign: "center",
        sortable: false,
        disableColumnMenu: true,
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
    {
        field: "categoryName",
        headerName: "Kategorija",
        width: 160,
        headerAlign: "center",
        align: "center",
        sortable: false,
        disableColumnMenu: true,
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
    {
      field: "action",
      headerName: "Radnje",
      headerAlign: "center",
      editable: false,
      headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
      cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
      sortable: false,
      filterable: true,
      disableColumnMenu: false,
      width: 370,
      renderHeader: (params) => <span >Radnje</span>,
      renderCell: (params) => {
        return (
          <div className='flex jstify-center items-center space-x-2 h-full pt-2'>
            <button
              onClick={() => handleEdit(params.row)}
              className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md'>
                <FaEdit className='mr-2'/>
                Ažuriraj
            </button>
            <button
            onClick={() => handleShowView(params.row)}
            className='flex items-center bg-slate-800 text-white px-4 h-9 rounded-md'>
              <FaEye className='mr-2'/>
              Prikaži
          </button>
          <button
            onClick={() => handleDelete(params.row)}
            className="flex items-center bg-red-500 hover:bg-red-600 text-white px-4 h-9 rounded-md"
        >
            <FaTrash className="mr-2" />
            Obriši
        </button>
        </div>
      )
    }
  },
];





export const adminPerformanceTableColumn = (
  handleEdit,
  handleImageUpload,
  handlePerformanceView,
  handleDelete
) => [
  // { 
  //   sortable: false,
  //   disableColumnMenu: true,
  //   field: "id",
  //   headerName: "ID",
  //   width: 75,
  //   headerAlign: "center",
  //   editable: false,
  //   headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
  //   cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
  //   renderHeader: (params) => <span  className="text-center">ID</span>
  //  },
  {
    sortable: false,
    disableColumnMenu: true,
    field: "showName",
    headerName: "Performance Name",
    width: 200,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Naziv Predstave</span>
   },

   {
        sortable: false,
        disableColumnMenu: true,
        field: "hallName",
        headerName: "Dvorana",
        
        minWidth: 200,
        headerAlign: "center",
        align: "center",
        editable: false,

        headerClassName:
            "text-black font-semibold !border !border-gray-300 !text-center",

        cellClassName:
            "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => params.value || "—",
    },
  
  {
    sortable: false,
    disableColumnMenu: true,
    field: "price",
    headerName: "Cijena",
    width: 100,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Cijena (€)</span>,
    valueFormatter: (value) =>
        value == null ? "" : Number(value).toFixed(2),
  },
  {
    sortable: false,
    disableColumnMenu: true,
    field: "discount",
    headerName: "Popust",
    width: 100,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Popust (%)</span>
  },
  {
    sortable: false,
    disableColumnMenu: true,
    field: "localDateTime",
    headerName: "Početak Izvedbe",
    width: 175,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Početak Izvedbe</span>,
    valueFormatter: (value) =>
        value
            ? new Date(value).toLocaleString("hr-HR", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            })
            : "",
  },
  {
    sortable: false,
    disableColumnMenu: true,
    field: "categoryName",
    headerName: "Naziv Kategorije",
    width: 130,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Naziv Kategorije</span>
  },
  {
    sortable: false,
    disableColumnMenu: true,
    field: "totalSeats",
    headerName: "Kapacitet",
    width: 100,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    renderHeader: (params) => <span >Broj Sjedala</span>
  },
  {
        sortable: false,
        disableColumnMenu: true,
        field: "availableSeats",
        headerName: "Dostupna sjedala",
        width: 145,
        headerAlign: "center",
        align: "center",
        editable: false,

        headerClassName:
            "text-black font-semibold !border !border-gray-300 !text-center",

        cellClassName:
            "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
  
  {
        sortable: false,
        disableColumnMenu: true,
        field: "status",
        headerName: "Status",
        width: 125,
        headerAlign: "center",
        align: "center",
        editable: false,

        headerClassName:
            "text-black font-semibold !border !border-gray-300 !text-center",

        cellClassName:
            "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => {

            const statusConfig = {
                DRAFT: {
                    label: "Nacrt",
                    style: "bg-slate-100 text-slate-700",
                },
                PUBLISHED: {
                    label: "Objavljeno",
                    style: "bg-green-100 text-green-700",
                },
                SOLD_OUT: {
                    label: "Rasprodano",
                    style: "bg-amber-100 text-amber-700",
                },
                
                FINISHED: {
                    label: "Završeno",
                    style: "bg-blue-100 text-blue-700",
                },
            };

            const config = statusConfig[params.value] || {
                label: params.value || "—",
                style: "bg-gray-100 text-gray-700",
            };

            return (
                <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${config.style}`}
                >
                    {config.label}
                </span>
            );
        },
    },
  {
    field: "action",
    headerName: "Radnje",
    sortable: false,
    disableColumnMenu: true,
    width: 155,
    headerAlign: "center",
    align: "center",
    editable: false,

    headerClassName:
        "text-black font-semibold !border !border-gray-300 !text-center",

    cellClassName:
        "text-slate-700 font-normal !border !border-gray-300 !text-center",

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
                        onClick={() =>
                            handlePerformanceView(performance)
                        }
                        sx={{ color: "#2563eb" }}
                    >
                        <FaEye size={16} />
                    </IconButton>

                </Tooltip>

                {/* Ažuriranje izvedbe */}
                <Tooltip
                    title={
                        disableEdit
                            ? "Izvedbu nije moguće ažurirati"
                            : "Ažuriraj izvedbu"
                    }
                    arrow
                >

                    <span className="inline-flex">

                        <IconButton
                            size="small"
                            aria-label="Ažuriraj izvedbu"
                            disabled={disableEdit}
                            onClick={() =>
                                handleEdit(performance)
                            }
                            sx={{ color: "#64748b" }}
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
                        onClick={() =>
                            handleImageUpload(performance)
                        }
                        sx={{ color: "#16a34a" }}
                    >
                        <FaImage size={16} />
                    </IconButton>

                </Tooltip>

                {/* Brisanje izvedbe */}
                <Tooltip
                    title={
                        disableDelete
                            ? "Izvedbu nije moguće obrisati"
                            : "Obriši izvedbu"
                    }
                    arrow
                >

                    <span className="inline-flex">

                        <IconButton
                            size="small"
                            aria-label="Obriši izvedbu"
                            disabled={disableDelete}
                            onClick={() =>
                                handleDelete(performance)
                            }
                            sx={{ color: "#dc2626" }}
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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => {

            const names = params.value || [];

            return (
                <Tooltip title={names.join(", ")} arrow>

                    <div className="flex flex-col items-center justify-center h-full w-full">

                        <span className="truncate max-w-full font-medium">
                            {names[0] || "—"}
                        </span>

                        {names.length > 1 && (
                            <span className="text-xs text-slate-500">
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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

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
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => (
            <div className="flex items-center justify-center h-full">

                <Tooltip title="Pregled detalja kupnje" arrow>
                    <IconButton
                        size="small"
                        aria-label="Pregled detalja kupnje"
                        onClick={() => handleViewOrder(params.row)}
                        sx={{ color: "#2563eb" }}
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
        sortable: false,
        disableColumnMenu: true,
        field: "userName",
        headerName: "Korisničko ime",
        flex: 1,
        minWidth: 150,
        headerAlign: "center",
        align: "center",
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => (
            <div className="flex items-center justify-center gap-2 h-full">

                {params.row.protectedAccount && (
                    <Tooltip
                        title="Zaštićeni administratorski račun"
                        arrow
                    >
                        <span className="inline-flex">
                            <FaShieldAlt
                                size={15}
                                className="text-amber-600"
                            />
                        </span>
                    </Tooltip>
                )}

                <span className={
                    params.row.protectedAccount
                        ? "font-semibold"
                        : ""
                }>
                    {params.value}
                </span>

            </div>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "email",
        headerName: "E-mail adresa",
        flex: 1.5,
        minWidth: 220,
        headerAlign: "center",
        align: "center",
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
    },
    {
        field: "createdAt",
        headerName: "Registriran",
        flex: 1,
        minWidth: 150,
        sortable: false,
        disableColumnMenu: true,
        headerAlign: "center",
        align: "center",

        headerClassName:
            "text-black font-semibold !border !border-gray-300 !text-center",

        cellClassName:
            "text-slate-700 font-normal !border !border-gray-300 !text-center",

        renderCell: (params) => {

            const accountAge = getAccountAge(params.value);

            const isOldUnverified = isOldUnverifiedAccount(
                params.value,
                params.row.emailVerified
            );

            return (
                <div className="flex flex-col items-center justify-center h-full">

                    <span className="text-sm font-medium">
                        {formatRegistrationDate(params.value)}
                    </span>

                    {accountAge && (
                        <span className={`text-xs ${
                            isOldUnverified
                                ? "text-amber-600 font-semibold"
                                : "text-slate-500"
                        }`}>
                            {accountAge}
                        </span>
                    )}

                </div>
            );
        },
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "emailVerified",
        headerName: "Verifikacija",
        flex: 1,
        minWidth: 130,
        headerAlign: "center",
        align: "center",
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
        renderCell: (params) => (
            <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    params.value
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}
            >
                {params.value ? "Verificiran" : "Nije verificiran"}
            </span>
        ),
    },
    {
        sortable: false,
        disableColumnMenu: true,
        field: "roles",
        headerName: "Uloga",
        flex: 1,
        minWidth: 130,
        headerAlign: "center",
        align: "center",
        headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
        cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",
        renderCell: (params) => {
            const roleNames = {
                ROLE_USER: "Korisnik",
                ROLE_ADMIN: "Administrator",
                
            };

            return (
                <span>
                    {(params.value || [])
                        .map((role) => roleNames[role] || role)
                        .join(", ")}
                </span>
            );
        },
    },

    {
      sortable: false,
      disableColumnMenu: true,
      field: "blocked",
      headerName: "Status",
      flex: 0.8,
      minWidth: 110,
      headerAlign: "center",
      align: "center",
      headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
      cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

      renderCell: (params) => {

          if (params.value == null) {
              return (
                  <span className="text-gray-400">
                      —
                  </span>
              );
          }

          return (
              <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      params.value
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                  }`}
              >
                  {params.value ? "Blokiran" : "Aktivan"}
              </span>
          );
      },
  },
    
{
    sortable: false,
    disableColumnMenu: true,
    field: "actions",
    headerName: "Radnje",
    flex: 1,
    minWidth: 170,
    headerAlign: "center",
    align: "center",
    headerClassName: "text-black font-semibold !border !border-gray-300 !text-center",
    cellClassName: "text-slate-700 font-normal !border !border-gray-300 !text-center",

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
            isProtected ||
            isCurrentUser ||
            !isRegularUser ||
            typeof user.emailVerified !== "boolean" ||
            typeof user.blocked !== "boolean" ||
            (isVerified && !isBlocked) ||
            isProcessing;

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
                        sx={{ color: "#2563eb" }}
                    >
                        <FaShoppingBag size={16} />
                    </IconButton>
                </Tooltip>

                {/* Ažuriranje korisnika */}
                <Tooltip
                    title={
                        isProtected
                            ? "Zaštićeni korisnički račun"
                            : isCurrentUser
                                ? "Ne možete mijenjati vlastitu korisničku ulogu"
                                : "Ažuriraj korisnika"
                    }
                    arrow
                >
                    <span className="inline-flex">
                        <IconButton
                            size="small"
                            aria-label="Ažuriraj korisnika"
                            disabled={disableUpdate}
                            onClick={() =>
                                handleUpdateUser(user)
                            }
                            sx={{ color: "#64748b" }}
                        >
                            <FaEdit size={16} />
                        </IconButton>
                    </span>
                </Tooltip>

                {/* Blokiranje / odblokiranje */}
                <Tooltip
                    title={
                        isProtected
                            ? "Zaštićeni korisnički račun"
                            : isCurrentUser
                                ? "Ne možete blokirati vlastiti račun"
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
                            onClick={() =>
                                handleBlockUser(user)
                            }
                            sx={{
                                color: isBlocked
                                    ? "#16a34a"
                                    : "#d97706"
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
                                    ? "Administratoru je potrebno prvo promijeniti ulogu"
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
                            onClick={() =>
                                handleDeleteUser(user)
                            }
                            sx={{ color: "#dc2626" }}
                        >
                            <FaTrash size={16} />
                        </IconButton>
                    </span>
                </Tooltip>

            </div>
        );
    },
},
]
