export default function FeedbackCard({

    feedback,

}) {

    return (

        <div className="rounded-2xl bg-slate-900 p-6">

            <h2 className="mb-5 text-2xl font-bold text-yellow-400">

                Overall Feedback

            </h2>

            <p className="text-lg leading-8 text-slate-300">

                {feedback}

            </p>

        </div>

    );

}