import { formatRevenue } from "../../../utils/formatPrice";

const iconColors = {
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    green: "bg-green-500/10 text-green-400 border-green-500/20",
    yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const DashboarsOverview = ({ title, amount, Icon, revenue = false, color = "blue" }) => {
    const convertAmount = revenue ? Number(amount).toFixed(2) : amount;

    return (
        <article className="bg-theatre-surface border border-theatre-border rounded-xl p-5 w-full min-w-0 shadow-sm hover:border-slate-500 transition-colors">
            <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-medium text-theatre-muted">
                    {title}
                </h3>
                <div className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-xl border ${iconColors[color] || iconColors.blue}`}>
                    <Icon size={24} />
                </div>
            </div>

            <p className="text-2xl sm:text-3xl font-bold text-theatre-text tabular-nums mt-4 wrap-break-word">
                {amount == null
                    ? "—"
                    : revenue
                        ? `${formatRevenue(convertAmount)} €`
                        : convertAmount}
            </p>
        </article>
    );
};

export default DashboarsOverview;