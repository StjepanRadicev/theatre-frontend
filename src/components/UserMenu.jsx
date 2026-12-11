import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiUser } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { FaShoppingCart, FaTachometerAlt, FaTicketAlt } from "react-icons/fa";
import { IoExitOutline } from "react-icons/io5";
import { BackDrop } from "./BackDrop";
import { logOutUser } from "../store/actions";



const UserMenu = ({ onNavigation }) => {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuNavigation = (event, destination) => {

    handleClose();

    onNavigation?.(event, destination);
};

  const auth = JSON.parse(localStorage.getItem("auth") || "{}");

  const username = auth.username || auth.userName || "";
  const isAdmin = auth.roles?.some(
      (role) => role === "ROLE_ADMIN" || role?.name === "ROLE_ADMIN"
  );

  const logoutHandler = () => {
    dispatch(logOutUser(navigate));
  };

  return (
    <div className="relative z-30">
      <button
            type="button"
            id={buttonId}
            aria-controls={open ? menuId : undefined}
            aria-haspopup="true"
            aria-expanded={open}
            onClick={handleClick}
            className="flex items-center gap-2
                    border border-theatre-border
                    bg-theatre-surface
                    hover:bg-theatre-hover
                    rounded-full p-1 pr-3
                    cursor-pointer transition-colors"
        >
            <Avatar
                sx={{
                    width: 32,
                    height: 32,
                    bgcolor: "#2563eb",
                    color: "#ffffff",
                    fontSize: 16,
                    fontWeight: 600,
                }}
            >
                {username.charAt(0).toUpperCase()}
            </Avatar>

            <span className="text-sm font-medium text-theatre-text
                            max-w-[120px] truncate">
                {username}
            </span>
        </button>

      <Menu
            id={menuId}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
            slotProps={{
                paper: {
                    sx: {
                        mt: 1.5,
                        minWidth: 220,
                        bgcolor: "#1e293b",
                        color: "#f8fafc",
                        border: "1px solid #334155",
                        borderRadius: "10px",

                        "& .MuiMenuItem-root": {
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: "14px",
                            padding: "12px 16px",

                            "&:hover": {
                                backgroundColor: "#334155",
                            },
                        },
                    },
                },
                list: {
                    "aria-labelledby": buttonId,
                },
            }}
        >

    {/* Korisničko ime i pristup administraciji */}

    {isAdmin && (
        <MenuItem
            component={Link}
            to="/admin"
            className="flex items-center gap-2"
            onClick={(event) =>
                handleMenuNavigation(event, "/admin")
            }
        >
            <FaTachometerAlt className="text-xl text-blue-400" />

            <span className="font-medium">
                Admin panel
            </span>
        </MenuItem>
    )}


    {/* Moje kupnje */}

    <MenuItem
        component={Link}
        to="/my-orders"
        className="flex gap-2"
        onClick={(event) =>
            handleMenuNavigation(event, "/my-orders")
        }
    >

        <FaTicketAlt className="text-xl text-blue-400" />

        <span className="font-semibold">
            Moje kupnje
        </span>

    </MenuItem>


    {/* Odjava */}

    <MenuItem
        onClick={logoutHandler}
        className="flex items-center gap-2"
    >
        <IoExitOutline className="text-xl text-red-400" />

        <span className="font-medium text-red-400">
            Odjava
        </span>
    </MenuItem>

</Menu>

      {open && <BackDrop />}
    </div>
  );
}

export default UserMenu;