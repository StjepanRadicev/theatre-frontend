import { Pagination } from "@mui/material";
import { useSearchParams } from "react-router-dom";

const Paginations = ({ numberOfPage }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page") || 1);

    const currentPage =
        Number.isSafeInteger(page) && page >= 1 ? page : 1;

    const onChangeHandler = (event, value) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", String(value));
        setSearchParams(params);
    };

    if (!numberOfPage || numberOfPage <= 1) return null;

    return (
        <Pagination
            count={numberOfPage}
            page={currentPage}
            siblingCount={0}
            boundaryCount={1}
            shape="rounded"
            onChange={onChangeHandler}
            sx={{
                "& .MuiPagination-ul": {
                    gap: "4px",
                },

                "& .MuiPaginationItem-root": {
                    color: "var(--color-theatre-text)",
                    backgroundColor: "var(--color-theatre-surface)",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontFamily: "Montserrat, sans-serif",
                    fontWeight: 500,
                    transition: "background-color 0.2s ease",

                    "&:hover": {
                        backgroundColor: "var(--color-theatre-hover)",
                        borderColor: "#475569",
                    },
                },

                "& .MuiPaginationItem-root.Mui-selected": {
                    backgroundColor: "var(--color-theatre-primary)",
                    borderColor: "var(--color-theatre-primary)",
                    color: "#ffffff",

                    "&:hover": {
                        backgroundColor: "var(--color-theatre-primary-hover)",
                    },
                },

                "& .MuiPaginationItem-ellipsis": {
                    backgroundColor: "transparent",
                    border: "none",
                },
            }}
        />
    );
};

export default Paginations;