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

import { fetchAllHall } from "../../../store/actions";

const AdminPerformanceFilter = () => {

    const dispatch = useDispatch();

    const [searchParams, setSearchParams] = useSearchParams();

    const { halls } = useSelector((state) => state.halls);

    const urlName = searchParams.get("name") || "";

    const [name, setName] = useState(urlName);
    const [dateError, setDateError] = useState("");

    const hallId = searchParams.get("hallId") || "";
    const status = searchParams.get("status") || "";
    const dateFrom = searchParams.get("dateFrom") || "";
    const dateTo = searchParams.get("dateTo") || "";

    const sortBy =
        searchParams.get("sortBy") || "localDateTime";

    const sortDir =
        searchParams.get("sortDir") || "asc";

    // Dohvaćanje dvorana
    useEffect(() => {
        dispatch(fetchAllHall());
    }, [dispatch]);

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setName(urlName);
    }, [urlName]);

    // Debounce pretraživanja
    useEffect(() => {

        const searchTerm = name.trim();

        if (searchTerm === urlName) return;

        const timeout = setTimeout(() => {

            const params = new URLSearchParams(searchParams);

            if (searchTerm) {
                params.set("name", searchTerm);
            } else {
                params.delete("name");
            }

            params.set("page", "1");

            setSearchParams(params, { replace: true });

        }, 500);

        return () => clearTimeout(timeout);

    }, [name, urlName, searchParams, setSearchParams]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (key, value) => {

        const nextDateFrom =
            key === "dateFrom" ? value : dateFrom;

        const nextDateTo =
            key === "dateTo" ? value : dateTo;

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

        const params = new URLSearchParams(searchParams);

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        params.set("page", "1");

        setSearchParams(params);
    };

    // Promjena sortiranja
    const handleSortChange = (value) => {

        const [field, direction] = value.split(":");

        const params = new URLSearchParams(searchParams);

        params.set("sortBy", field);
        params.set("sortDir", direction);
        params.set("page", "1");

        setSearchParams(params);
    };

    // Poništavanje filtera
    const handleResetFilters = () => {

        setName("");
        setDateError("");

        setSearchParams({
            page: "1",
        });
    };

    const hasFilters =
        name !== "" ||
        hallId !== "" ||
        status !== "" ||
        dateFrom !== "" ||
        dateTo !== "" ||
        sortBy !== "localDateTime" ||
        sortDir !== "asc";

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-4 mb-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {/* Naziv predstave */}
                <TextField
                    size="small"
                    fullWidth
                    label="Pretraži izvedbe"
                    placeholder="Naziv predstave"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaSearch className="text-slate-500" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                {/* Dvorana */}
                <FormControl fullWidth size="small">

                    <InputLabel id="performance-hall-filter">
                        Dvorana
                    </InputLabel>

                    <Select
                        labelId="performance-hall-filter"
                        label="Dvorana"
                        value={
                            (halls || []).some(
                                (hall) =>
                                    String(hall.hallId) === hallId
                            )
                                ? hallId
                                : ""
                        }
                        onChange={(e) =>
                            handleFilterChange(
                                "hallId",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Sve dvorane
                        </MenuItem>

                        {(halls || []).map((hall) => (
                            <MenuItem
                                key={hall.hallId}
                                value={String(hall.hallId)}
                            >
                                {hall.name}
                            </MenuItem>
                        ))}

                    </Select>
                </FormControl>

                {/* Status izvedbe */}
                <FormControl fullWidth size="small">

                    <InputLabel id="performance-status-filter">
                        Status izvedbe
                    </InputLabel>

                    <Select
                        labelId="performance-status-filter"
                        label="Status izvedbe"
                        value={status}
                        onChange={(e) =>
                            handleFilterChange(
                                "status",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Svi statusi
                        </MenuItem>

                        <MenuItem value="DRAFT">
                            Nacrt
                        </MenuItem>

                        <MenuItem value="PUBLISHED">
                            Objavljeno
                        </MenuItem>

                        <MenuItem value="SOLD_OUT">
                            Rasprodano
                        </MenuItem>

                    

                        <MenuItem value="FINISHED">
                            Završeno
                        </MenuItem>

                    </Select>
                </FormControl>

                {/* Sortiranje */}
                <FormControl fullWidth size="small">

                    <InputLabel id="performance-sort-filter">
                        Sortiranje
                    </InputLabel>

                    <Select
                        labelId="performance-sort-filter"
                        label="Sortiranje"
                        value={`${sortBy}:${sortDir}`}
                        onChange={(e) =>
                            handleSortChange(e.target.value)
                        }
                    >

                        <MenuItem value="localDateTime:asc">
                            Datum – uzlazno
                        </MenuItem>

                        <MenuItem value="localDateTime:desc">
                            Datum – silazno
                        </MenuItem>

                        <MenuItem value="showName:asc">
                            Naziv – A do Ž
                        </MenuItem>

                        <MenuItem value="showName:desc">
                            Naziv – Ž do A
                        </MenuItem>

                        <MenuItem value="price:asc">
                            Cijena – od najniže
                        </MenuItem>

                        <MenuItem value="price:desc">
                            Cijena – od najviše
                        </MenuItem>

                    </Select>

                </FormControl>

                {/* Početni datum */}
                <TextField
                    type="date"
                    size="small"
                    fullWidth
                    label="Datum izvedbe od"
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
                />

                {/* Završni datum */}
                <TextField
                    type="date"
                    size="small"
                    fullWidth
                    label="Datum izvedbe do"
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
                />

                {/* Poništavanje filtera */}
                <div className="xl:col-span-2 flex justify-end">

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

            </div>

            {dateError && (
                <Alert severity="warning" className="mt-4">
                    {dateError}
                </Alert>
            )}

        </div>
    );
};

export default AdminPerformanceFilter;