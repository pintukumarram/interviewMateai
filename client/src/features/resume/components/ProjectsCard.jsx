import { FolderGit2 } from "lucide-react";

export default function ProjectsCard({ projects = [] }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="mb-6 flex items-center gap-3">

                <FolderGit2
                    size={24}
                    className="text-cyan-400"
                />

                <h2 className="text-2xl font-semibold text-white">
                    Projects
                </h2>

            </div>

            {projects.length > 0 ? (
                <div className="space-y-5">

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-slate-800 bg-slate-800/50 p-5"
                        >

                            <h3 className="mb-3 text-lg font-semibold text-white">
                                {project.name}
                            </h3>

                            <div className="flex flex-wrap gap-2">

                                {(project.tools || []).map((tool) => (
                                    <span
                                        key={tool}
                                        className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300"
                                    >
                                        {tool}
                                    </span>
                                ))}

                            </div>

                        </div>
                    ))}

                </div>
            ) : (
                <p className="text-slate-400">
                    No projects found.
                </p>
            )}

        </div>
    );
}