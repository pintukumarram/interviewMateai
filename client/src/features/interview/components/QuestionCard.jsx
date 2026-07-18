export default function QuestionCard({

    question,

}) {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-5 text-xl font-semibold text-white">

                Current Question

            </h2>

            <p className="text-lg leading-8 text-slate-300">

                {question}

            </p>

        </div>

    );

}