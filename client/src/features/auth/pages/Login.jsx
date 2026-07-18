import { useNavigate } from "react-router-dom";
import { useState } from "react";

import AuthFooter from "../components/AuthFooter";
import AuthLayoutCard from "../components/AuthLayoutCard";
import AuthHeader from "../components/AuthHeader";
import AuthInput from "../components/AuthInput";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../schemas/loginSchema";
import { loginUser } from "../../../services/authService";
import { useAuth } from "../../../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    
    // Destructure the login function from your Auth Context
    const { login } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await loginUser(data);

            // Trigger context login to manage state and token persistence cleanly
            login(response.access_token, response.user);

            alert(response.message);
            navigate("/dashboard");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Login Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">
            <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />
            <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[150px]" />

            <div className="relative z-10">
                <AuthLayoutCard>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <AuthHeader
                            title="Welcome Back 👋"
                            subtitle="Sign in to continue your AI interview journey."
                        />

                        <AuthInput
                            label="Email Address"
                            type="email"
                            placeholder="Enter your email"
                            error={errors.email?.message}
                            {...register("email")}
                        />

                        <PasswordInput
                            label="Password"
                            placeholder="Enter your password"
                            error={errors.password?.message}
                            {...register("password")}
                        />

                        <div className="mb-6 flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm text-slate-400">
                                <input
                                    type="checkbox"
                                    className="accent-cyan-500"
                                />
                                Remember me
                            </label>

                            <button
                                type="button"
                                className="text-sm text-cyan-400 hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <AuthButton loading={loading}>
                            Login
                        </AuthButton>

                        <AuthFooter
                            text="Don't have an account?"
                            linkText="Create Account"
                            to="/register"
                        />
                    </form>
                </AuthLayoutCard>
            </div>
        </div>
    );
}