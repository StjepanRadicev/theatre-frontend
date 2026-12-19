import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

const monthNames = [
    "Sij", "Velj", "Ožu", "Tra",
    "Svi", "Lip", "Srp", "Kol",
    "Ruj", "Lis", "Stu", "Pro",
];

const MonthlySoldTicketsChart = ({ monthlySoldTickets = [] }) => {
    const chartData = monthlySoldTickets.map((item) => ({
        month: `${monthNames[item.month - 1]} ${item.year}`,
        tickets: Number(item.soldTickets),
    }));

    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-5 sm:p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-theatre-text">
                    Mjesečna prodaja ulaznica
                </h2>
                <p className="text-sm text-theatre-muted mt-1">
                    Broj prodanih ulaznica po mjesecima
                </p>
            </div>

            {chartData.length === 0 ? (
                <p className="text-center text-theatre-muted py-10">
                    Nema podataka o prodanim ulaznicama.
                </p>
            ) : (
                <div className="w-full h-80 min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 15, left: 0, bottom: 5 }}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#334155"
                            />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#94a3b8", fontSize: 12 }}
                                tickMargin={12}
                            />
                            <YAxis
                                allowDecimals={false}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#94a3b8", fontSize: 12 }}
                                tickMargin={8}
                                width={45}
                            />
                            <Tooltip
                                formatter={(value) => [
                                    Number(value).toLocaleString("hr-HR"),
                                    "Prodane ulaznice",
                                ]}
                                contentStyle={{
                                    backgroundColor: "#0f172a",
                                    borderRadius: "10px",
                                    border: "1px solid #475569",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                                    fontSize: "13px",
                                }}
                                labelStyle={{
                                    color: "#f8fafc",
                                    fontWeight: 600,
                                    marginBottom: "5px",
                                }}
                                itemStyle={{ color: "#c084fc" }}
                                cursor={{ fill: "rgba(148,163,184,0.08)" }}
                            />
                            <Bar
                                dataKey="tickets"
                                fill="#a855f7"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={60}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default MonthlySoldTicketsChart;