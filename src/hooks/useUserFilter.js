import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { dashboardUsersAction } from "../store/actions";

export const buildUserQueryParams = (searchParams) => {

    const params = new URLSearchParams();

    const currentPage = Math.max(
        1,
        Number(searchParams.get("page")) || 1
    );

    params.set("pageNumber", String(currentPage - 1));
    params.set("pageSize", "10");

    const search = searchParams.get("search");
    const blocked = searchParams.get("blocked");
    const emailVerified = searchParams.get("emailVerified");
    const role = searchParams.get("role");

    if (search?.trim()) {
        params.set("search", search.trim());
    }

    if (blocked === "true" || blocked === "false") {
        params.set("blocked", blocked);
    }

    if (emailVerified === "true" || emailVerified === "false") {
        params.set("emailVerified", emailVerified);
    }

    if (role === "ROLE_USER" || role === "ROLE_ADMIN") {
        params.set("role", role);
    }

    return params.toString();
};

export const useDashboardUserFilter = () => {

    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();

    useEffect(() => {

        dispatch(
            dashboardUsersAction(
                buildUserQueryParams(searchParams)
            )
        );

    }, [dispatch, searchParams]);
};