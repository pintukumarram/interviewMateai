const counts = [5, 10, 15];

export default function QuestionCountSelector({
    value,
    onChange,
}) {
    return (
        <div>

            <h3 className="mb-4 text-lg font-semibold text-white">
                Number of Questions
            </h3>

            <div className="grid grid-cols-3 gap-4">

                {counts.map((count) => (

                    <button
                        key={count}
                        type="button"
                        onClick={() => onChange(count)}
                        className={`rounded-xl border px-4 py-3 transition ${
                            value === count
                                ? "border-cyan-500 bg-cyan-500 text-white"
                                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400"
                        }`}
                    >
                        {count}
                    </button>

                ))}

            </div>

        </div>
    );
}