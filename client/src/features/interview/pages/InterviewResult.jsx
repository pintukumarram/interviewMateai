import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getInterviewResult } from "../services/interviewService";

import OverallScoreCard from "../components/OverallScoreCard";
import TechnicalScoreCard from "../components/TechnicalScoreCard";
import CommunicationScoreCard from "../components/CommunicationScoreCard";
import ConfidenceScoreCard from "../components/ConfidenceScoreCard";

import StrengthsCard from "../components/StrengthsCard";
import WeaknessesCard from "../components/WeaknessesCard";
import RecommendationCard from "../components/RecommendationCard";
import FeedbackCard from "../components/FeedbackCard";

export default function InterviewResult() {

    const { interviewId } = useParams();

    const navigate = useNavigate();

    const [result, setResult] = useState(null);

    useEffect(() => {

        loadResult();

    }, []);

    const loadResult = async () => {

        try {

            const response =
                await getInterviewResult(interviewId);

            setResult(response.result);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!result) {

        return (

            <div className="flex h-screen items-center justify-center bg-slate-950">

                <h1 className="text-white text-3xl">

                    Loading Evaluation...

                </h1>

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-slate-950 p-8">

            <div className="mx-auto max-w-7xl">

                <h1 className="mb-10 text-4xl font-bold text-white">

                    AI Interview Report

                </h1>

                <div className="grid gap-6 md:grid-cols-4">

                    <OverallScoreCard score={result.overall_score} />

                    <TechnicalScoreCard score={result.technical_score} />

                    <CommunicationScoreCard score={result.communication_score} />

                    <ConfidenceScoreCard score={result.confidence_score} />

                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-2">

                    <StrengthsCard
                        strengths={result.strengths}
                    />

                    <WeaknessesCard
                        weaknesses={result.weaknesses}
                    />

                </div>

                <div className="mt-6">

                    <RecommendationCard
                        recommendations={result.recommendations}
                    />

                </div>

                <div className="mt-6">

                    <FeedbackCard
                        feedback={result.overall_feedback}
                    />

                </div>

                <button

                    onClick={() => navigate("/dashboard")}

                    className="mt-10 rounded-xl bg-cyan-600 px-8 py-3 text-white"

                >

                    Back to Dashboard

                </button>

            </div>

        </div>

    );

}