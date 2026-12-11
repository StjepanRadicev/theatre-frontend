import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import {
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    InputAdornment,
    Alert,
} from "@mui/material";

import { FaSearch, FaUndo } from "react-icons/fa";

import { fetchDropdownShows } from "../../../store/actions";

const OrderFilter = () => {

    const dispatch = useDispatch();

    const [searchParams, setSearchParams] = useSearchParams();

    const { dropdownShows } = useSelector(
        (state) => state.shows
    );

    const urlSearch = searchParams.get("search") || "";

    const [search, setSearch] = useState(urlSearch);

    const showId = searchParams.get("showId") || "";
    const dateFrom = searchParams.get("dateFrom") || "";
    const dateTo = searchParams.get("dateTo") || "";

    const [dateError, setDateError] = useState("");

    // Dohvaćanje predstava
    useEffect(() => {
        dispatch(fetchDropdownShows());
    }, [dispatch]);

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setSearch(urlSearch);
    }, [urlSearch]);

    // Debounce tekstualnog pretraživanja
    useEffect(() => {

        const searchTerm = search.trim();

        if (searchTerm === urlSearch) return;

        const timeout = setTimeout(() => {

            setSearchParams((previous) => {

                const params = new URLSearchParams(previous);

                if (searchTerm) {
                    params.set("search", searchTerm);
                } else {
                    params.delete("search");
                }

                params.set("page", "1");

                return params;

            }, { replace: true });

        }, 500);

        return () => clearTimeout(timeout);

    }, [search, urlSearch, setSearchParams]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (name, value) => {

        const nextDateFrom =
            name === "dateFrom" ? value : dateFrom;

        const nextDateTo =
            name === "dateTo" ? value : dateTo;

        if (
            nextDateFrom &&
            nextDateTo &&
            nextDateFrom > nextDateTo
        ) {
            setDateError(
                "Početni datum ne može biti nakon završnog datuma."
            );
            return;
        }

        setDateError("");

        setSearchParams((previous) => {

            const params = new URLSearchParams(previous);

            if (value) {
                params.set(name, value);
            } else {
                params.delete(name);
            }

            params.set("page", "1");

            return params;
        });
    };

    // Poništavanje svih filtera
    const handleResetFilters = () => {

        setSearch("");
        setDateError("");

        setSearchParams({
            page: "1",
        });
    };

    const hasFilters =
        search !== "" ||
        showId !== "" ||
        dateFrom !== "" ||
        dateTo !== "";

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-4 mb-6">

            <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center">

                {/* Pretraživanje korisnika */}
                <TextField
                    size="small"
                    fullWidth
                    label="Pretraži kupnje"
                    placeholder="Korisničko ime ili e-mail"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaSearch className="text-slate-500" />
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{ flex: 1.5 }}
                />

                {/* Filter prema predstavi */}
                <FormControl
                    fullWidth
                    size="small"
                    sx={{ flex: 1.2 }}
                >
                    <InputLabel id="order-show-filter">
                        Predstava
                    </InputLabel>

                    <Select
                        labelId="order-show-filter"
                        label="Predstava"
                        value={
                            showId &&
                            dropdownShows?.some(
                                (show) =>
                                    String(show.showId) === showId
                            )
                                ? showId
                                : ""
                        }
                        onChange={(e) =>
                            handleFilterChange(
                                "showId",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Sve predstave
                        </MenuItem>

                        {(dropdownShows || []).map((show) => (
                            <MenuItem
                                key={show.showId}
                                value={String(show.showId)}
                            >
                                {show.showName}
                            </MenuItem>
                        ))}

                    </Select>
                </FormControl>

                {/* Početni datum */}
                <TextField
                    type="date"
                    size="small"
                    fullWidth
                    label="Datum kupnje od"
                    value={dateFrom}
                    onChange={(e) =>
                        handleFilterChange(
                            "dateFrom",
                            e.target.value
                        )
                    }
                    slotProps={{
                        inputLabel: {
                            shrink: true,
                        },
                    }}
                    sx={{ flex: 1 }}
                />

                {/* Završni datum */}
                <TextField
                    type="date"
                    size="small"
                    fullWidth
                    label="Datum kupnje do"
                    value={dateTo}
                    onChange={(e) =>
                        handleFilterChange(
                            "dateTo",
                            e.target.value
                        )
                    }
                    slotProps={{
                        inputLabel: {
                            shrink: true,
                        },
                    }}
                    sx={{ flex: 1 }}
                />

                {/* Poništavanje filtera */}
                <Button
                    variant="outlined"
                    startIcon={<FaUndo size={13} />}
                    onClick={handleResetFilters}
                    disabled={!hasFilters && !dateError}
                    sx={{
                        whiteSpace: "nowrap",
                        minHeight: 40,
                        textTransform: "none",
                    }}
                >
                    Poništi filtere
                </Button>

            </div>

            {dateError && (
                <Alert severity="warning" className="mt-4">
                    {dateError}
                </Alert>
            )}

        </div>
    );
};

export default OrderFilter;