"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  ShieldAlert,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { setUserRole } from "@/lib/store";

const DEMO_CREDS = {
  student: {
    label: "Student Login",
    subtitle: "Sign in with your university email to submit and track grievances.",
    email: "sarthak@uni.edu",
    password: "student123",
    redirect: "/student",
    accent: "blue",
  },
  admin: {
    label: "Admin / Staff Login",
    subtitle: "Sign in with staff credentials to manage tickets and view SLA analytics.",
    email: "admin@uni.edu",
    password: "admin123",
    redirect: "/admin",
    accent: "purple",
  },
};

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialRole = params.get("role") === "admin" ? "admin" : "student";

  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const config = DEMO_CREDS[role];
  const isAdmin = role === "admin";

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setEmail("");
    setPassword("");
    setError("");
  };

  const fillDemo = () => {
    setEmail(config.email);
    setPassword(config.password);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      email.trim().toLowerCase() !== config.email ||
      password !== config.password
    ) {
      setError(`Invalid credentials. Use ${config.email} / ${config.password} for the demo.`);
      return;
    }

    setUserRole(role);
    router.push(config.redirect);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Role Selection
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 shadow-xl">
          {/* Role Switcher */}
          <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-1">
            <button
              type="button"
              onClick={() => switchRole("student")}
              className={`rounded-lg py-2 text-xs font-medium transition ${
                !isAdmin
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => switchRole("admin")}
              className={`rounded-lg py-2 text-xs font-medium transition ${
                isAdmin
                  ? "bg-purple-600 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Admin / Staff
            </button>
          </div>

          {/* Header */}
          <div className="mb-6 text-center">
            <div
              className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${
                isAdmin
                  ? "bg-purple-600/20 text-purple-400"
                  : "bg-blue-600/20 text-blue-400"
              }`}
            >
              {isAdmin ? (
                <ShieldAlert className="h-6 w-6" />
              ) : (
                <GraduationCap className="h-6 w-6" />
              )}
            </div>
            <h1 className="text-2xl font-bold text-slate-100">{config.label}</h1>
            <p className="mt-1 text-xs text-slate-400">{config.subtitle}</p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                University Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={config.email}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-9 pr-10 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  title={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full rounded-lg py-2.5 text-sm font-medium text-white transition ${
                isAdmin
                  ? "bg-purple-600 hover:bg-purple-500"
                  : "bg-blue-600 hover:bg-blue-500"
              }`}
            >
              Sign In as {isAdmin ? "Admin" : "Student"}
            </button>
          </form>

          {/* One-click Demo Auto-Fill */}
          <div className="mt-5 border-t border-slate-800 pt-4 text-center">
            <button
              type="button"
              onClick={fillDemo}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-slate-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Auto-fill Demo Credentials
            </button>
            <p className="mt-1.5 font-mono text-[11px] text-slate-500">
              {config.email} / {config.password}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
          Loading login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}