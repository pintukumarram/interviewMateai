import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import HistoryList from "../components/HistoryList";
import EmptyHistory from "../components/EmptyHistory";
import { getResumeHistory } from "../services/historyService";

export default function History() {
    const navigate = useNavigate();

    const [resumes, setResumes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const response = await getResumeHistory();
            setResumes(response.resumes);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleView = (resumeId) => {
        navigate(`/resume/${resumeId}`);
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-12">
            <div className="mx-auto max-w-6xl">
                <h1 className="mb-10 text-4xl font-bold text-white">
                    My Resumes
                </h1>

                {resumes.length === 0 ? (
                    <EmptyHistory />
                ) : (
                    <HistoryList
                        resumes={resumes}
                        onView={handleView}
                    />
                )}
            </div>
        </div>
    );
}