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

const formatCurrency = (value) =>
    new Intl.NumberFormat("hr-HR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(value));

const MonthlyRevenueChart = ({ monthlyRevenue = [] }) => {
    const chartData = monthlyRevenue.map((item) => ({
        month: `${monthNames[item.month - 1]} ${item.year}`,
        revenue: Number(item.revenue),
    }));

    return (
        <div className="bg-theatre-surface border border-theatre-border rounded-xl shadow-sm p-5 sm:p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-theatre-text">
                    Mjesečni prihod
                </h2>
                <p className="text-sm text-theatre-muted mt-1">
                    Prihod od plaćenih ulaznica po mjesecima
                </p>
            </div>

            {chartData.length === 0 ? (
                <p className="text-center text-theatre-muted py-10">
                    Nema podataka o prihodima.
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
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: "#94a3b8", fontSize: 12 }}
                                tickFormatter={(value) =>
                                    `${new Intl.NumberFormat("hr-HR", {
                                        maximumFractionDigits: 0,
                                    }).format(value)} €`
                                }
                                width={75}
                                tickMargin={8}
                            />
                            <Tooltip
                                formatter={(value) => [formatCurrency(value), "Prihod"]}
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
                                itemStyle={{ color: "#60a5fa" }}
                                cursor={{ fill: "rgba(148,163,184,0.08)" }}
                            />
                            <Bar
                                dataKey="revenue"
                                fill="#3b82f6"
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

export default MonthlyRevenueChart;