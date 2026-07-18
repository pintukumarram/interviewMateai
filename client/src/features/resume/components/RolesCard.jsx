import { Briefcase } from "lucide-react";

export default function RolesCard({ roles = [] }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <Briefcase
                    className="text-cyan-400"
                    size={24}
                />

                <h2 className="text-2xl font-semibold text-white">
                    Recommended Roles
                </h2>

            </div>

            <div className="flex flex-wrap gap-3">

                {roles.length > 0 ? (
                    roles.map((role) => (
                        <span
                            key={role}
                            className="rounded-full bg-green-500/10 px-4 py-2 text-sm font-medium text-green-300"
                        >
                            {role}
                        </span>
                    ))
                ) : (
                    <p className="text-slate-400">
                        No recommended roles available.
                    </p>
                )}

            </div>

        </div>
    );
}