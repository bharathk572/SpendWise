import Brand from "../components/Brand";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

import authService from "../services/authService";
import useAuth from "../hooks/useAuth";
import type { LoginRequest } from "../types/Auth";

export default function Login() {
  const navigate = useNavigate();

  const { login, token } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>();

  if (token) return <Navigate to="/dashboard" replace />;
  const onSubmit = async (data: LoginRequest) => {
    try {
      const response = await authService.login(data);

      localStorage.setItem("fullName", response.fullName);

      localStorage.setItem("email", response.email);

      login(response.token);

      toast.success(`Welcome back, ${response.fullName}!`);

      navigate("/dashboard", {
        replace: true,
      });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Invalid email or password.",
        );
      } else {
        toast.error("Something went wrong.");
      }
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
          <h1>Welcome back</h1>
          <p>Sign in to your SpendWise account.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="auth-fields">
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
                  autoComplete="current-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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

            <button type="submit" disabled={isSubmitting} className="primary">
              {isSubmitting ? "Signing in…" : "Sign in"}{" "}
              <ArrowRight size={18} />
            </button>
          </form>
          <footer>
            Don’t have an account? <Link to="/register">Create account</Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
