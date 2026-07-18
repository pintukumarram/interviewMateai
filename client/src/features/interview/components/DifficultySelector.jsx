const difficulties = [
    "easy",
    "medium",
    "hard",
];

export default function DifficultySelector({
    value,
    onChange,
}) {
    return (
        <div>

            <h3 className="mb-4 text-lg font-semibold text-white">
                Difficulty
            </h3>

            <div className="grid grid-cols-3 gap-4">

                {difficulties.map((difficulty) => (

                    <button
                        key={difficulty}
                        onClick={() => onChange(difficulty)}
                        type="button"
                        className={`rounded-xl border px-4 py-3 capitalize transition ${
                            value === difficulty
                                ? "border-cyan-500 bg-cyan-500 text-white"
                                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400"
                        }`}
                    >
                        {difficulty}
                    </button>

                ))}

            </div>

        </div>
    );
}