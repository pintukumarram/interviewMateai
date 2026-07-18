export default function ResumeSelector({
    resumes,
    value,
    onChange,
}) {
    return (
        <div className="space-y-2">

            <label className="text-sm font-medium text-slate-300">
                Choose Resume
            </label>

            <select
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-500"
            >
                <option value="">
                    Select Resume
                </option>

                {resumes.map((resume) => (
                    <option
                        key={resume.id}
                        value={resume.id}
                    >
                        {resume.filename}
                    </option>
                ))}

            </select>

        </div>
    );
}