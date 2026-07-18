import { useAuth } from "../../../context/AuthContext";

export default function GreetingBanner() {
    const { user } = useAuth();

    const hour = new Date().getHours();

    let greeting = "Good Evening";

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    }

    return (
        <div className="mb-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-cyan-600 to-blue-700 p-8 shadow-xl">

            <h1 className="text-4xl font-bold text-white">
                {greeting}, {user?.full_name?.split(" ")[0]} 👋
            </h1>

            <p className="mt-3 text-lg text-cyan-100">
                Welcome back to InterviewMate.
                Continue improving your interview skills with AI.
            </p>

        </div>
    );
}