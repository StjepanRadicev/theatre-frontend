import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/api';

const PrivateRoute = ({ publicPage = false, adminOnly = false }) => {

    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.roles?.includes("ROLE_ADMIN");

    const [adminAccess, setAdminAccess] = useState(null);

    useEffect(() => {

        if (!adminOnly || !isAdmin) return;

        let active = true;

        setAdminAccess(null);

        const checkAdminAccess = async () => {
            try {
                const { data } = await api.get("/auth/user");

                if (!active) return;

                if (data.roles?.includes("ROLE_ADMIN")) {
                    setAdminAccess(true);
                } else {
                    setAdminAccess(false);
                    toast.error("Nemate administratorske ovlasti.");
                }

            } catch (error) {

                if (!active) return;

                setAdminAccess(false);

                toast.error(
                    error?.response?.data?.message ||
                    "Pristup administratorskom sučelju nije moguć."
                );
            }
        };

        checkAdminAccess();

        return () => {
            active = false;
        };

    }, [adminOnly, isAdmin, user?.id]);

    if (publicPage) {
        return user ? <Navigate to="/" /> : <Outlet />;
    }

    if (adminOnly) {

        if (!isAdmin) {
            return <Navigate to="/" replace />;
        }

        if (adminAccess === null) {
            return null;
        }

        if (!adminAccess) {
            return <Navigate to="/" replace />;
        }
    }

    return user
        ? <Outlet />
        : <Navigate to="/login" />;
};

export default PrivateRoute;
























































