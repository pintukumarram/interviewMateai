import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FileText,
    Award,
    BarChart3,
    Upload,
    History,
    User,
} from "lucide-react";

import GreetingBanner from "../components/GreetingBanner";
import DashboardCard from "../components/DashboardCard";
import RecentResumeCard from "../components/RecentResumeCard";
import QuickActionCard from "../components/QuickActionCard";

import { getDashboard } from "../services/dashboardService";

export default function Dashboard() {
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await getDashboard();
            setDashboard(response.dashboard);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
                Loading Dashboard...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 p-8">

            <div className="mx-auto max-w-7xl">

                <GreetingBanner />

                {/* Statistics */}

                <div className="mb-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                    <DashboardCard
                        title="Total Resumes"
                        value={dashboard.total_resumes}
                        icon={<FileText size={28} />}
                    />

                    <DashboardCard
                        title="Highest ATS"
                        value={`${dashboard.highest_ats}%`}
                        icon={<Award size={28} />}
                        color="text-green-400"
                    />

                    <DashboardCard
                        title="Average ATS"
                        value={`${dashboard.average_ats}%`}
                        icon={<BarChart3 size={28} />}
                        color="text-yellow-400"
                    />

                    <DashboardCard
                        title="AI Status"
                        value="Ready"
                        icon={<Award size={28} />}
                        color="text-cyan-400"
                    />

                </div>

                {/* Recent Resume */}

                <div className="mb-10">

                    <RecentResumeCard
                        resume={dashboard.latest_resume}
                    />

                </div>

                {/* Quick Actions */}

                <h2 className="mb-5 text-3xl font-bold text-white">
                    Quick Actions
                </h2>

                <div className="grid gap-6 md:grid-cols-2">

                    <QuickActionCard
                        title="Upload Resume"
                        description="Upload a new resume for AI analysis."
                        icon={<Upload size={24} />}
                        onClick={() => navigate("/upload-resume")}
                    />

                    <QuickActionCard
                        title="Resume History"
                        description="View all uploaded resumes."
                        icon={<History size={24} />}
                        onClick={() => navigate("/history")}
                    />

                    <QuickActionCard
                        title="Start AI Interview"
                        description="Practice technical interviews."
                        icon={<Award size={24} />}
                        onClick={() => navigate("/history")}
                    />

                    <QuickActionCard
                        title="Profile"
                        description="Manage your account settings."
                        icon={<User size={24} />}
                        onClick={() => navigate("/profile")}
                    />

                </div>

            </div>

        </div>
    );
}