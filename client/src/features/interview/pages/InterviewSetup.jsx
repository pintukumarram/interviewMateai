import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ResumeSelector from "../components/ResumeSelector";
import DifficultySelector from "../components/DifficultySelector";
import QuestionCountSelector from "../components/QuestionCountSelector";
import InterviewInfoCard from "../components/InterviewInfoCard";
import StartInterviewButton from "../components/StartInterviewButton";

import {
    generateInterview,
    getResumes,
} from "../services/interviewService";

export default function InterviewSetup() {

    const navigate = useNavigate();

    const [resumes, setResumes] = useState([]);

    const [resumeId, setResumeId] = useState("");

    const [difficulty, setDifficulty] = useState("medium");

    const [questionCount, setQuestionCount] = useState(5);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {

        try {

            const response = await getResumes();

            setResumes(response.resumes);

            if (response.resumes.length > 0) {
                setResumeId(response.resumes[0].id);
            }

        } catch (error) {

            console.error(error);

        }

    };

    const handleGenerate = async () => {

        if (!resumeId) {
            alert("Please select a resume.");
            return;
        }

        try {

            setLoading(true);

            const response = await generateInterview({

                resume_id: resumeId,

                difficulty,

                question_count: questionCount,

            });

            navigate(`/interview/${response.interview_id}`);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to generate interview."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="mx-auto max-w-4xl">

            <h1 className="mb-2 text-4xl font-bold text-white">
                AI Mock Interview
            </h1>

            <p className="mb-10 text-slate-400">
                Prepare with a resume-based AI technical interview.
            </p>

            <div className="grid gap-8 lg:grid-cols-2">

                <div className="space-y-8 rounded-2xl border border-slate-800 bg-slate-900 p-8">

                    <ResumeSelector
                        resumes={resumes}
                        value={resumeId}
                        onChange={setResumeId}
                    />

                    <DifficultySelector
                        value={difficulty}
                        onChange={setDifficulty}
                    />

                    <QuestionCountSelector
                        value={questionCount}
                        onChange={setQuestionCount}
                    />

                </div>

                <div className="space-y-6">

                    <InterviewInfoCard
                        difficulty={difficulty}
                        questionCount={questionCount}
                    />

                    <StartInterviewButton
                        loading={loading}
                        onClick={handleGenerate}
                    />

                </div>

            </div>

        </div>

    );

}