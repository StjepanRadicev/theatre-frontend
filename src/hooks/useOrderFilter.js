import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { getOrdersForDashboard } from "../store/actions";

const useOrderFilter = () => {

    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();

    useEffect(() => {

        const params = new URLSearchParams();

        const currentPage = Math.max(
            1,
            Number(searchParams.get("page")) || 1
        );

        params.set("pageNumber", currentPage - 1);
        params.set("pageSize", 10);

        const search = searchParams.get("search");
        const showId = searchParams.get("showId");
        const dateFrom = searchParams.get("dateFrom");
        const dateTo = searchParams.get("dateTo");

        if (search?.trim()) {
            params.set("search", search.trim());
        }

        if (showId) {
            params.set("showId", showId);
        }

        if (dateFrom) {
            params.set("dateFrom", dateFrom);
        }

        if (dateTo) {
            params.set("dateTo", dateTo);
        }

        params.set("sortBy", "orderDate");
        params.set("sortOrder", "desc");

        dispatch(
            getOrdersForDashboard(params.toString())
        );

    }, [dispatch, searchParams]);
};

export default useOrderFilter;