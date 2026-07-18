export default function InterviewHeader({

    currentQuestion,

    totalQuestions,

}) {

    return (

        <div>

            <h1 className="text-4xl font-bold text-white">

                AI Mock Interview

            </h1>

            <p className="mt-3 text-slate-400">

                Question {currentQuestion + 1} of {totalQuestions}

            </p>

        </div>

    );

}