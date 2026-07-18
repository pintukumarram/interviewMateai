export default function RecommendationCard({

    recommendations,

}) {

    return (

        <div className="rounded-2xl bg-slate-900 p-6">

            <h2 className="mb-5 text-2xl font-bold text-cyan-400">

                Recommendations

            </h2>

            <ul className="space-y-3">

                {recommendations?.map((item, index) => (

                    <li
                        key={index}
                        className="rounded-lg bg-slate-800 p-3 text-slate-200"
                    >

                        💡 {item}

                    </li>

                ))}

            </ul>

        </div>

    );

}