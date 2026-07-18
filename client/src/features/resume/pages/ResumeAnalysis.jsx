import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getResumeById } from "../services/resumeService";

import AnalysisHeader from "../components/AnalysisHeader";
import ATSScoreCard from "../components/ATSScoreCard";
import SummaryCard from "../components/SummaryCard";
import SkillsCard from "../components/SkillsCard";
import ProjectsCard from "../components/ProjectsCard";
import StrengthCard from "../components/StrengthCard";
import RolesCard from "../components/RolesCard";

export default function ResumeAnalysis() {
    const { resumeId } = useParams();
    const navigate = useNavigate();

    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadResume();
    }, []);

    const loadResume = async () => {
        try {
            const response = await getResumeById(resumeId);
            setResume(response.resume);
        } catch (error) {
            console.error(error);
            navigate("/history");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
                Loading Resume Analysis...
            </div>
        );
    }

    const analysis = resume.analysis;

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10">

            <div className="mx-auto max-w-6xl space-y-6">

                <AnalysisHeader
                    filename={resume.filename}
                    uploadedAt={resume.uploaded_at}
                />

                <ATSScoreCard
                    score={analysis.ats_score}
                />

                <SummaryCard
                    summary={analysis.summary}
                />

                <SkillsCard
                    skills={analysis.skills}
                />

                <ProjectsCard
                    projects={analysis.projects}
                />

                <StrengthCard
                    strengths={analysis.strengths}
                    weaknesses={analysis.weaknesses}
                />

                <RolesCard
                    roles={analysis.recommended_roles}
                />

            </div>

        </div>
    );
}