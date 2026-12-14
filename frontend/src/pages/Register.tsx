import Brand from "../components/Brand";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

import authService from "../services/authService";
import useAuth from "../hooks/useAuth";

import type { RegisterRequest } from "../types/Auth";

export default function Register() {
  const navigate = useNavigate();

  const { token } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<
    RegisterRequest & {
      confirmPassword: string;
    }
  >();

  const password = watch("password");

  if (token) return <Navigate to="/dashboard" replace />;
  const onSubmit = async (
    data: RegisterRequest & {
      confirmPassword: string;
    },
  ) => {
    try {
      await authService.register({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });

      toast.success("Account created successfully!");

      navigate("/login", {
        replace: true,
      });
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ??
          error?.response?.data ??
          "Registration failed.",
      );
    }
  };

  return (
    <main className="auth">
      <section className="scene">
        <Brand />
        <div className="caption">
          A clearer view of
          <br />
          your spending.
        </div>
      </section>
      <section className="entry">
        <div>
          <Brand />
          <h1>Create your account</h1>
          <p>Start tracking your everyday expenses.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="auth-fields">
            {/* Full Name */}

            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-slate-800"
              >
                Full Name
              </label>

              <div className="relative">
                <User
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="fullName"
                  autoComplete="name"
                  type="text"
                  placeholder="Enter your full name"
                  {...register("fullName", {
                    required: "Full name is required",
                  })}
                  className="field"
                />
              </div>

              {errors.fullName && (
                <p className="mt-2 text-sm text-red-700">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-800"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  autoComplete="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                  className="field"
                />
              </div>

              {errors.email && (
                <p className="mt-2 text-sm text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-800"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="password"
                  autoComplete="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  className="field"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-800"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-2 text-sm text-red-700">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-slate-800"
              >
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="confirmPassword"
                  autoComplete="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  {...register("confirmPassword", {
                    required: "Confirm your password",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                  className="field"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-800"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-red-700">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
            <button type="submit" disabled={isSubmitting} className="primary">
              {isSubmitting ? "Creating account…" : "Create account"}{" "}
              <ArrowRight size={18} />
            </button>
          </form>
          <footer>
            Already have an account? <Link to="/login">Sign in</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
