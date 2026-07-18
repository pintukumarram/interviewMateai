import {
    LayoutDashboard,
    FileText,
    History,
    Mic,
    User,
    LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const menuItems = [
        {
            title: "Dashboard",
            icon: <LayoutDashboard size={20} />,
            path: "/dashboard",
        },
        {
            title: "Upload Resume",
            icon: <FileText size={20} />,
            path: "/upload-resume",
        },
        {
            title: "History",
            icon: <History size={20} />,
            path: "/history",
        },
        {
            title: "AI Interview",
            icon: <Mic size={20} />,
            path: "/interview",
        },
        {
            title: "Profile",
            icon: <User size={20} />,
            path: "/profile",
        },
    ];

    return (
        <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-slate-900">

            <div className="border-b border-slate-800 p-6">

                <h1 className="text-3xl font-bold text-cyan-400">
                    InterviewMate
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                    AI Interview Preparation
                </p>

            </div>

            <nav className="flex-1 space-y-2 p-4">

                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                                isActive
                                    ? "bg-cyan-500 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`
                        }
                    >
                        {item.icon}
                        {item.title}
                    </NavLink>
                ))}

            </nav>

            <div className="border-t border-slate-800 p-4">

                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500/10"
                >
                    <LogOut size={20} />
                    Logout
                </button>

            </div>

        </aside>
    );
}