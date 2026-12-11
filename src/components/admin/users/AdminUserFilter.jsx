import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    InputAdornment,
} from "@mui/material";

import { FaSearch, FaUndo } from "react-icons/fa";

const AdminUserFilter = ({ isProcessing = false }) => {

    const [searchParams, setSearchParams] = useSearchParams();

    const urlSearch = searchParams.get("search") || "";

    const [search, setSearch] = useState(urlSearch);

    const blocked = searchParams.get("blocked") || "";
    const role = searchParams.get("role") || "";
    const emailVerified =
        searchParams.get("emailVerified") || "";

    // Sinkronizacija tražilice s URL-om
    useEffect(() => {
        setSearch(urlSearch);
    }, [urlSearch]);

    // Debounce pretraživanja
    useEffect(() => {

        const searchTerm = search.trim();

        if (searchTerm === urlSearch || isProcessing) return;

        const timeout = setTimeout(() => {

            const params = new URLSearchParams(searchParams);

            if (searchTerm) {
                params.set("search", searchTerm);
            } else {
                params.delete("search");
            }

            params.set("page", "1");

            setSearchParams(params, { replace: true });

        }, 500);

        return () => clearTimeout(timeout);

    }, [
        search,
        urlSearch,
        searchParams,
        setSearchParams,
        isProcessing
    ]);

    // Promjena pojedinačnog filtera
    const handleFilterChange = (name, value) => {

        const params = new URLSearchParams(searchParams);

        if (value !== "") {
            params.set(name, value);
        } else {
            params.delete(name);
        }

        params.set("page", "1");

        setSearchParams(params);
    };

    // Poništavanje svih filtera
    const handleResetFilters = () => {

        setSearch("");

        setSearchParams({
            page: "1",
        });
    };

    const hasFilters =
        search !== "" ||
        blocked !== "" ||
        role !== "" ||
        emailVerified !== "";

    return (
        <div className="bg-white border border-slate-200 rounded-lg p-4 mb-6">

            <div className="flex flex-col xl:flex-row gap-4 items-stretch xl:items-center">

                {/* Pretraživanje korisnika */}
                <TextField
                    size="small"
                    fullWidth
                    label="Pretraži korisnike"
                    placeholder="Korisničko ime ili e-mail"
                    value={search}
                    disabled={isProcessing}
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

                {/* Status korisničkog računa */}
                <FormControl
                    fullWidth
                    size="small"
                    disabled={isProcessing}
                    sx={{ flex: 1 }}
                >

                    <InputLabel id="user-status-filter">
                        Status računa
                    </InputLabel>

                    <Select
                        labelId="user-status-filter"
                        label="Status računa"
                        value={blocked}
                        onChange={(e) =>
                            handleFilterChange(
                                "blocked",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Svi statusi
                        </MenuItem>

                        <MenuItem value="false">
                            Aktivan
                        </MenuItem>

                        <MenuItem value="true">
                            Blokiran
                        </MenuItem>

                    </Select>

                </FormControl>

                {/* Korisnička uloga */}
                <FormControl
                    fullWidth
                    size="small"
                    disabled={isProcessing}
                    sx={{ flex: 1 }}
                >

                    <InputLabel id="user-role-filter">
                        Korisnička uloga
                    </InputLabel>

                    <Select
                        labelId="user-role-filter"
                        label="Korisnička uloga"
                        value={role}
                        onChange={(e) =>
                            handleFilterChange(
                                "role",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Sve uloge
                        </MenuItem>

                        <MenuItem value="ROLE_USER">
                            Korisnik
                        </MenuItem>

                        <MenuItem value="ROLE_ADMIN">
                            Administrator
                        </MenuItem>

                    </Select>

                </FormControl>

                {/* Verifikacija e-mail adrese */}
                <FormControl
                    fullWidth
                    size="small"
                    disabled={isProcessing}
                    sx={{ flex: 1 }}
                >

                    <InputLabel id="user-verification-filter">
                        Verifikacija
                    </InputLabel>

                    <Select
                        labelId="user-verification-filter"
                        label="Verifikacija"
                        value={emailVerified}
                        onChange={(e) =>
                            handleFilterChange(
                                "emailVerified",
                                e.target.value
                            )
                        }
                    >

                        <MenuItem value="">
                            Svi korisnici
                        </MenuItem>

                        <MenuItem value="true">
                            Verificiran
                        </MenuItem>

                        <MenuItem value="false">
                            Nije verificiran
                        </MenuItem>

                    </Select>

                </FormControl>

                {/* Poništavanje filtera */}
                <Button
                    variant="outlined"
                    startIcon={<FaUndo size={13} />}
                    onClick={handleResetFilters}
                    disabled={!hasFilters || isProcessing}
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
    );
};

export default AdminUserFilter;