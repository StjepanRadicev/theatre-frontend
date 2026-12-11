import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { dashboardPerformancesAction, fetchPerformances } from "../store/actions";

const usePerformanceFilter = () => {
    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();

    useEffect(() => {
        const params = new URLSearchParams();

        const page = Number(searchParams.get("page") || 1);

        const currentPage =
            Number.isSafeInteger(page) && page >= 1 ? page : 1;

        const sortOrder =
            searchParams.get("sortDir") === "desc" ? "desc" : "asc";

        const sortBy =
            searchParams.get("sortBy") === "price" ? "price" : "localDateTime";

        const category = searchParams.get("category");
        const keyword = searchParams.get("name")?.trim();

        params.set("pageNumber", String(currentPage - 1));
        params.set("sortBy", sortBy);
        params.set("sortDir", sortOrder);

        if (category && category !== "all") {
            params.set("category", category);
        }

        if (keyword) {
            params.set("name", keyword);
        }

        dispatch(fetchPerformances(params.toString()));
    }, [dispatch, searchParams]);
};

export const buildPerformanceQueryParams = (searchParams) => {

    const params = new URLSearchParams();

    const currentPage = Math.max(
        1,
        Number(searchParams.get("page")) || 1
    );

    params.set("pageNumber", String(currentPage - 1));
    params.set("pageSize", "10");

    const name = searchParams.get("name");
    const hallId = searchParams.get("hallId");
    const status = searchParams.get("status");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    const sortBy =
        searchParams.get("sortBy") || "localDateTime";

    const sortDir =
        searchParams.get("sortDir") || "asc";

    if (name?.trim()) {
        params.set("name", name.trim());
    }

    if (hallId) {
        params.set("hallId", hallId);
    }

    if (status) {
        params.set("status", status);
    }

    if (dateFrom) {
        params.set("dateFrom", dateFrom);
    }

    if (dateTo) {
        params.set("dateTo", dateTo);
    }

    params.set("sortBy", sortBy);
    params.set("sortDir", sortDir);

    return params.toString();
};



export const useDashboardPerformanceFilter = () => {

    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();

    useEffect(() => {

        dispatch(
            dashboardPerformancesAction(
                buildPerformanceQueryParams(searchParams)
            )
        );

    }, [dispatch, searchParams]);
};


export default usePerformanceFilter;