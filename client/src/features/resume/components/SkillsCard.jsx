import { Code2 } from "lucide-react";

export default function SkillsCard({ skills = [] }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <Code2
                    className="text-cyan-400"
                    size={24}
                />

                <h2 className="text-2xl font-semibold text-white">
                    Technical Skills
                </h2>

            </div>

            <div className="flex flex-wrap gap-3">

                {skills.length > 0 ? (
                    skills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300"
                        >
                            {skill}
                        </span>
                    ))
                ) : (
                    <p className="text-slate-400">
                        No skills found.
                    </p>
                )}

            </div>

        </div>
    );
}