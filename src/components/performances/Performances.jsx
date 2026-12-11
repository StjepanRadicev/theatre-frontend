import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    FaExclamationTriangle,
    FaSearch,
} from "react-icons/fa";

import { fetchCategories } from "../../store/actions";

import Filter from "./Filter";
import usePerformanceFilter from "../../hooks/usePerformanceFilter";

import Loader from "../shared/Loader";
import Paginations from "../shared/Paginations";
import PerformanceCard from "../shared/PerformanceCard";


const Performances = () => {
    const dispatch = useDispatch();

    const {
        isLoading,
        errorMessage,
        isWaking,
    } = useSelector(
        (state) => state.errors
    );

    const {
        performances,
        categories,
        pagination,
    } = useSelector(
        (state) => state.performances
    );

    // Dohvaćanje izvedbi prema filterima

    usePerformanceFilter();


    // Dohvaćanje kategorija

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);


    return (

        <main className="min-h-screen
                         bg-theatre-bg
                         text-theatre-text
                         font-montserrat">

            <div className="max-w-[1600px] mx-auto
                            lg:px-14 sm:px-8 px-4 py-10">

                {/* Zaglavlje stranice */}

                <div className="border-l-4
                                border-theatre-primary
                                pl-4 mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold">
                        Izvedbe
                    </h1>
                    <p className="text-theatre-muted
                                  text-sm sm:text-base mt-3">
                        Istražite aktualni repertoar i pronađite
                        svoju sljedeću predstavu.
                    </p>
                </div>


                {/* Filteri */}

                <div className="mb-8">
                    <Filter
                        categories={categories ?? []}
                    />
                </div>
                {/* Učitavanje */}

                {isLoading ? (
                    <div className="min-h-[400px]
                                    flex flex-col items-center
                                    justify-center gap-4">

                        <Loader />
                        {isWaking && (
                            <p className="text-theatre-muted
                                          text-center text-sm">
                                Server se pokreće, molimo pričekajte...
                            </p>
                        )}
                    </div>
                ) : errorMessage ? (


                    /* Greška */

                    <div className="min-h-[400px]
                                    flex flex-col items-center
                                    justify-center gap-4 text-center">
                        <FaExclamationTriangle
                            size={36}
                            className="text-theatre-warning"
                        />
                        <h2 className="text-xl font-semibold">
                            Dohvat izvedbi nije uspio.
                        </h2>
                        <p className="text-theatre-muted">
                            {errorMessage}
                        </p>
                    </div>

                ) : !performances?.length ? (
                    /* Nema rezultata */

                    <div className="min-h-[400px]
                                    flex flex-col items-center
                                    justify-center gap-4 text-center">

                        <div className="bg-theatre-surface
                                        border border-theatre-border
                                        rounded-full p-6">
                            <FaSearch
                                size={32}
                                className="text-theatre-muted"
                            />
                        </div>
                        <h2 className="text-xl font-semibold">
                            Nema pronađenih izvedbi.
                        </h2>
                        <p className="text-theatre-muted text-sm">
                            Pokušajte promijeniti kriterije pretraživanja
                            ili očistiti filtere.
                        </p>
                    </div>
                ) : (

                    /* Rezultati */

                    <section>
                        {/* Broj rezultata */}

                        <div className="flex justify-between
                                        items-center mb-5">
                            <p className="text-theatre-muted text-sm">
                                Pronađeno izvedbi:{" "}
                                <span className="font-semibold
                                                 text-theatre-text">
                                    {pagination?.totalElements
                                        ?? performances.length}
                                </span>
                            </p>
                        </div>
                        {/* Kartice izvedbi */}

                        <div className="grid grid-cols-1 gap-5">
                            {performances.map((item) => (
                                <PerformanceCard
                                    key={item.performanceId}
                                    {...item}
                                />
                            ))}
                        </div>
                        {/* Paginacija */}

                        {pagination?.totalPages > 1 && (
                            <div className="flex justify-center
                                            mt-10 pb-6">
                                <Paginations
                                    numberOfPage={
                                        pagination.totalPages
                                    }
                                    totalPerformances={
                                        pagination.totalElements
                                    }
                                />
                            </div>
                        )}
                    </section>
                )}
            </div>
        </main>
    );
};

export default Performances;