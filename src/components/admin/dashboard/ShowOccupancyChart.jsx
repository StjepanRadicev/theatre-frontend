const ShowOccupancyChart = ({ showOccupancy = [] }) => {
    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-5 sm:p-6">
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-theatre-text">
                    Top 5 predstava prema popunjenosti
                </h2>
                <p className="text-sm text-theatre-muted mt-1">
                    Postotak prodanih sjedala kroz sve izvedbe predstave
                </p>
            </div>

            {showOccupancy.length === 0 ? (
                <p className="text-center text-theatre-muted py-10">
                    Nema podataka o popunjenosti predstava.
                </p>
            ) : (
                <div className="space-y-7">
                    {showOccupancy.map((show) => {
                        const occupancy = Number(show.occupancyPercentage);
                        const progress = Math.min(100, Math.max(0, occupancy));

                        return (
                            <div key={show.showId}>
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-theatre-text wrap-break-word">
                                            {show.showName}
                                        </h3>
                                        <p className="text-sm text-theatre-muted mt-1">
                                            {show.performanceCount} izvedbi
                                            {" · "}
                                            {show.soldSeats} / {show.totalSeats} sjedala
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-lg bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 text-sm font-semibold text-blue-400 tabular-nums">
                                        {occupancy.toFixed(2)} %
                                    </span>
                                </div>

                                <div
                                    className="w-full bg-theatre-bg border border-theatre-border rounded-full h-3 overflow-hidden"
                                    role="progressbar"
                                    aria-label={`Popunjenost predstave ${show.showName}`}
                                    aria-valuenow={progress}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                >
                                    <div
                                        className="bg-blue-500 h-full rounded-full transition-all duration-500"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                <div className="flex justify-between mt-2 text-xs text-theatre-muted">
                                    <span>0 %</span>
                                    <span>100 %</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ShowOccupancyChart;