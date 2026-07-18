import { ArrowRight } from "lucide-react";

export default function QuickActionCard({
    title,
    description,
    icon,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 text-left transition-all hover:border-cyan-500 hover:bg-slate-800"
        >

            <div className="flex items-center gap-4">

                <div className="rounded-xl bg-cyan-500/10 p-4 text-cyan-400">
                    {icon}
                </div>

                <div>

                    <h3 className="text-lg font-semibold text-white">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                        {description}
                    </p>

                </div>

            </div>

            <ArrowRight
                className="text-cyan-400"
                size={22}
            />

        </button>
    );
}