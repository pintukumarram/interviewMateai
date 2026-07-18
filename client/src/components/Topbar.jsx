import { Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Topbar() {
    const { user } = useAuth();

    return (
        <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-900 px-8">

            <div>

                <h2 className="text-2xl font-bold text-white">
                    Welcome Back 👋
                </h2>

                <p className="text-slate-400">
                    Have a productive day.
                </p>

            </div>

            <div className="flex items-center gap-6">

                <Bell
                    className="text-slate-400"
                    size={22}
                />

                <div className="text-right">

                    <p className="font-semibold text-white">
                        {user?.full_name}
                    </p>

                    <p className="text-sm text-slate-400">
                        {user?.email}
                    </p>

                </div>

            </div>

        </header>
    );
}