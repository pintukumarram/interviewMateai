import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import { registerSchema } from "../schemas/registerSchema";
import { registerUser } from "../../../services/authService";

import AuthLayoutCard from "../components/AuthLayoutCard";
import AuthHeader from "../components/AuthHeader";
import AuthInput from "../components/AuthInput";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";
import AuthFooter from "../components/AuthFooter";

export default function Register() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await registerUser({
                full_name: data.full_name,
                email: data.email,
                password: data.password,
            });

            alert(response.message);

            navigate("/login");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">

            {/* Background Blur */}
            <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

            <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[150px]" />

            <div className="relative z-10">

                <AuthLayoutCard>

                    <form onSubmit={handleSubmit(onSubmit)}>

                        <AuthHeader
                            title="Create Account 🚀"
                            subtitle="Start your AI interview preparation journey."
                        />

                        <AuthInput
                            label="Full Name"
                            placeholder="Enter your full name"
                            error={errors.full_name?.message}
                            {...register("full_name")}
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
                            placeholder="Create a password"
                            error={errors.password?.message}
                            {...register("password")}
                        />

                        <PasswordInput
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            error={errors.confirmPassword?.message}
                            {...register("confirmPassword")}
                        />

                        <label className="mt-2 flex items-center gap-2 text-sm text-slate-400">

                            <input
                                type="checkbox"
                                className="accent-cyan-500"
                                {...register("agree")}
                            />

                            I agree to the Terms & Privacy Policy

                        </label>

                        {errors.agree && (
                            <p className="mt-2 text-sm text-red-400">
                                {errors.agree.message}
                            </p>
                        )}

                        <AuthButton loading={loading}>
                            Create Account
                        </AuthButton>

                        <AuthFooter
                            text="Already have an account?"
                            linkText="Login"
                            to="/login"
                        />

                    </form>

                </AuthLayoutCard>

            </div>

        </div>
    );
}