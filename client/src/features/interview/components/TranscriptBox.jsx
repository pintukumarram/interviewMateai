export default function TranscriptBox({

    transcript,

}) {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="mb-4 text-xl font-semibold text-white">

                Your Answer

            </h2>

            <div className="min-h-[180px] rounded-xl bg-slate-950 p-4">

                <p className="whitespace-pre-wrap text-slate-300">

                    {transcript || "Waiting for your answer..."}

                </p>

            </div>

        </div>

    );

}