import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
    FaExclamationTriangle,
    FaArrowRight,
    FaTheaterMasks,
} from "react-icons/fa";

import HeroBanner from "./HeroBanner";
import PerformanceCard from "../shared/PerformanceCard";
import Loader from "../shared/Loader";

import { fetchPerformances } from "../../store/actions";


const Home = () => {

    const dispatch = useDispatch();

    const { performances } = useSelector(
        (state) => state.performances
    );

    const { isLoading, errorMessage, isWaking } = useSelector(
        (state) => state.errors
    );


    useEffect(() => {

        dispatch(fetchPerformances());

    }, [dispatch]);


    return (

        <main className="min-h-screen bg-theatre-bg text-theatre-text font-montserrat">

            <div className="max-w-[1600px] mx-auto lg:px-14 sm:px-8 px-4 py-8">


                {/* Učitavanje */}

                {isLoading ? (

                    <div className="min-h-[400px] flex flex-col items-center justify-center gap-4">

                        <Loader />

                        {isWaking && (

                            <p className="text-theatre-muted text-sm text-center">

                                Server se pokreće, molimo pričekajte...

                            </p>

                        )}

                    </div>

                ) : errorMessage ? (


                    /* Greška prilikom dohvaćanja */

                    <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 text-center">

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

                        <button

                            type="button"

                            onClick={() =>
                                dispatch(fetchPerformances())
                            }

                            className="bg-theatre-primary hover:bg-theatre-primary-hover text-white px-5 py-3 rounded-lg text-sm font-medium transition-colors"

                        >

                            Pokušaj ponovno

                        </button>

                    </div>

                ) : !performances?.length ? (


                    /* Prazan repertoar */

                    <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 text-center">

                        <FaTheaterMasks
                            size={56}
                            className="text-blue-400"
                        />

                        <h1 className="text-2xl font-semibold">

                            Trenutačno nema najavljenih izvedbi.

                        </h1>

                        <p className="text-theatre-muted">

                            Posjetite nas ponovno i istražite novi repertoar.

                        </p>

                    </div>

                ) : (

                    <>

                        {/* Istaknute izvedbe */}

                        <HeroBanner
                            performances={performances}
                        />


                        {/* Nadolazeće izvedbe */}

                        <section className="mt-12 pb-8">


                            {/* Zaglavlje sekcije */}

                            <div className="flex flex-wrap justify-between items-end gap-4 mb-6">

                                <div className="border-l-4 border-theatre-primary pl-4">

                                    <h1 className="text-2xl sm:text-3xl font-bold">

                                        Nadolazeće izvedbe

                                    </h1>

                                    <p className="text-theatre-muted text-sm mt-2">

                                        Istražite aktualni repertoar.

                                    </p>

                                </div>


                                <Link

                                    to="/performances"

                                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"

                                >

                                    Sve izvedbe

                                    <FaArrowRight size={13} />

                                </Link>

                            </div>


                            {/* Kartice izvedbi */}

                            <div className="grid grid-cols-1 gap-5">

                                {performances
                                    .slice(0, 2)
                                    .map((item) => (

                                        <PerformanceCard

                                            key={item.performanceId}

                                            {...item}

                                        />

                                    ))}

                            </div>

                        </section>

                    </>

                )}

            </div>

        </main>
    );
};

export default Home;