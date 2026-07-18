export default function ProgressBar({

    currentQuestion,

    totalQuestions,

}) {

    const progress =
        ((currentQuestion + 1) / totalQuestions) * 100;

    return (

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">

            <div

                style={{
                    width: `${progress}%`,
                }}

                className="h-full bg-cyan-500"

            />

        </div>

    );

}