export default function DashboardCard({
    title,
    value,
    icon,
    color = "text-cyan-400",
}) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500">

            <div className="mb-4 flex items-center justify-between">

                <h3 className="text-sm font-medium uppercase tracking-wide text-slate-400">
                    {title}
                </h3>

                <div className={color}>
                    {icon}
                </div>

            </div>

            <h2 className="text-4xl font-bold text-white">
                {value}
            </h2>

        </div>
    );
}