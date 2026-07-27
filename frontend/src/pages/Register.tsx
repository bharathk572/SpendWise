import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    Wallet,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";

import authService from "../services/authService";
import useAuth from "../hooks/useAuth";

import type { RegisterRequest } from "../types/Auth";

export default function Register() {

    const navigate = useNavigate();

    const { token } = useAuth();

    const [showPassword, setShowPassword] =
        useState(false);

    if (token) {
        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );
    }

    const {
        register,
        handleSubmit,
        watch,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<
        RegisterRequest & {
            confirmPassword: string;
        }
    >();

    const password = watch("password");

    const onSubmit = async (
        data: RegisterRequest & {
            confirmPassword: string;
        }
    ) => {

        try {

            await authService.register({

                fullName: data.fullName,
                email: data.email,
                password: data.password,

            });

            toast.success(
                "Account created successfully!"
            );

            navigate("/login", {
                replace: true,
            });

        } catch (error: any) {

            toast.error(
                error?.response?.data?.message ??
                error?.response?.data ??
                "Registration failed."
            );

        }

    };

    return (

        <div className="relative min-h-screen overflow-hidden bg-slate-950">

            {/* Background */}

            <div className="absolute inset-0">

                <div className="absolute -top-48 -left-48 h-[420px] w-[420px] animate-pulse rounded-full bg-blue-600/20 blur-[160px]" />

                <div className="absolute top-0 right-0 h-[380px] w-[380px] animate-pulse rounded-full bg-indigo-600/20 blur-[170px]" />

                <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 animate-pulse rounded-full bg-cyan-500/10 blur-[180px]" />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(2,6,23,.9))]" />

            </div>

            <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">

                <div className="w-full max-w-md">

                    {/* Logo */}

                    <div className="mb-10 text-center">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-[0_25px_70px_rgba(37,99,235,.55)]">

                            <Wallet
                                size={38}
                                className="text-white"
                            />

                        </div>

                        <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-white">

                            SpendWise

                        </h1>

                        <p className="mt-4 text-lg text-slate-400">

                            Smart expense management
                            for everyday life.

                        </p>

                    </div>

                    {/* Register Card */}

                    <div className="relative group rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-3xl shadow-[0_25px_80px_rgba(0,0,0,.45)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-[0_35px_90px_rgba(37,99,235,.30)]">

                        <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-blue-500/5" />

                        <h2 className="text-3xl font-bold text-white">

                            Create Your Account 🚀

                        </h2>

                        <p className="mt-2 text-slate-400">

                            Join SpendWise and start tracking your expenses smarter.

                        </p>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="mt-10 space-y-7"
                        >
                                                        {/* Full Name */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">

                                    Full Name

                                </label>

                                <div className="relative">

                                    <User
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Enter your full name"
                                        {...register("fullName", {
                                            required: "Full name is required",
                                        })}
                                        className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900/70 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                                    />

                                </div>

                                {errors.fullName && (

                                    <p className="mt-2 text-sm text-red-400">

                                        {errors.fullName.message}

                                    </p>

                                )}

                            </div>

                            {/* Email */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">

                                    Email Address

                                </label>

                                <div className="relative">

                                    <Mail
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        {...register("email", {
                                            required: "Email is required",
                                            pattern: {
                                                value:
                                                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message:
                                                    "Enter a valid email",
                                            },
                                        })}
                                        className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900/70 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                                    />

                                </div>

                                {errors.email && (

                                    <p className="mt-2 text-sm text-red-400">

                                        {errors.email.message}

                                    </p>

                                )}

                            </div>

                            {/* Password */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">

                                    Password

                                </label>

                                <div className="relative">

                                    <Lock
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Create a password"
                                        {...register("password", {
                                            required:
                                                "Password is required",
                                            minLength: {
                                                value: 6,
                                                message:
                                                    "Minimum 6 characters",
                                            },
                                        })}
                                        className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900/70 pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                                    >

                                        {showPassword ? (

                                            <EyeOff size={20} />

                                        ) : (

                                            <Eye size={20} />

                                        )}

                                    </button>

                                </div>

                                {errors.password && (

                                    <p className="mt-2 text-sm text-red-400">

                                        {errors.password.message}

                                    </p>

                                )}

                            </div>

                            {/* Confirm Password */}

                            <div>

                                <label className="mb-2 block text-sm font-medium text-slate-300">

                                    Confirm Password

                                </label>

                                <div className="relative">

                                    <Lock
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Confirm your password"
                                        {...register(
                                            "confirmPassword",
                                            {
                                                required:
                                                    "Confirm your password",
                                                validate: (
                                                    value
                                                ) =>
                                                    value ===
                                                        password ||
                                                    "Passwords do not match",
                                            }
                                        )}
                                        className="h-14 w-full rounded-2xl border border-white/10 bg-slate-900/70 pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition-all duration-300 hover:border-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                                    >

                                        {showPassword ? (

                                            <EyeOff size={20} />

                                        ) : (

                                            <Eye size={20} />

                                        )}

                                    </button>

                                </div>

                                {errors.confirmPassword && (

                                    <p className="mt-2 text-sm text-red-400">

                                        {
                                            errors.confirmPassword
                                                .message
                                        }

                                    </p>

                                )}

                            </div>
                                                        <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex h-14 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-lg font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_25px_70px_rgba(59,130,246,.55)] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting
                                    ? "Creating Account..."
                                    : "Create Account"}
                            </button>

                            <div className="relative py-2">

                                <div className="absolute inset-0 flex items-center">

                                    <div className="w-full border-t border-white/10" />

                                </div>

                                <div className="relative flex justify-center">

                                    <span className="bg-[rgba(15,23,42,.85)] px-4 text-sm text-slate-400">

                                        Already have an account?

                                    </span>

                                </div>

                            </div>

                            <Link
                                to="/login"
                                className="flex h-14 w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg font-semibold text-slate-200 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
                            >
                                Sign In
                            </Link>

                        </form>

                    </div>

                    <p className="mt-8 text-center text-sm text-slate-500">

                        © {new Date().getFullYear()} SpendWise.
                        Built with ❤️ using React & Spring Boot.

                    </p>

                </div>

            </div>

        </div>

    );

}