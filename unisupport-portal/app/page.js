"use client";
import { useRouter } from "next/navigation";
import { GraduationCap, ShieldAlert, Search, Zap, Clock, Lock } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <Clock className="h-3.5 w-3.5" /> Active SLA Guarantee · Avg Response: 1.4 Hrs
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
            UniSupport Portal
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            A fast, simple, and secure Next.js system to submit, auto-route, and track student grievances on campus.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <button
            onClick={() => router.push("/login?role=student")}
            className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:border-blue-500/60 hover:bg-slate-900/80"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-slate-100 group-hover:text-blue-400">
              Student Login
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Continue as a student to submit complaints, use the AI Smart Helper, and track ticket progress live.
            </p>
          </button>

          <button
            onClick={() => router.push("/login?role=admin")}
            className="group rounded-2xl border border-slate-800 bg-slate-900 p-7 text-left transition hover:border-purple-500/60 hover:bg-slate-900/80"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-slate-100 group-hover:text-purple-400">
              Admin / Staff Login
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Continue as staff to access the Admin Console, view SLA analytics, and resolve student grievances.
            </p>
          </button>
        </div>

        <div className="mt-8 grid gap-4 text-center sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 text-sm text-slate-300">
            <Zap className="mx-auto mb-1.5 h-5 w-5 text-amber-400" />
            Instant Auto-Routing
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 text-sm text-slate-300">
            <Search className="mx-auto mb-1.5 h-5 w-5 text-blue-400" />
            Live Ticket Tracking
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 text-sm text-slate-300">
            <Lock className="mx-auto mb-1.5 h-5 w-5 text-emerald-400" />
            Safe &amp; Private History
          </div>
        </div>
      </div>
    </main>
  );
}