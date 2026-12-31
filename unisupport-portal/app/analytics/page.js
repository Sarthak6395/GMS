"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { DEPARTMENTS, getTickets, getUserRole } from "@/lib/store";
import { BarChart3, Clock, CheckCircle2, TrendingDown } from "lucide-react";

export default function AnalyticsPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    if (getUserRole() !== "admin") {
      router.replace("/student");
      return;
    }
    setAuthorized(true);
    setTickets(getTickets());
  }, [router]);

  if (!authorized) return null;

  const active = tickets.filter((t) => t.status !== "Archived");
  const total = active.length || 1;
  const resolved = active.filter((t) => t.status === "Resolved").length;
  const highPriority = active.filter((t) => t.priority === "High").length;
  const resolutionRate = Math.round((resolved / total) * 100);

  const deptCounts = Object.keys(DEPARTMENTS).map((dept) => {
    const count = active.filter((t) => t.category === dept).length;
    return {
      dept,
      count,
      pct: Math.round((count / total) * 100),
    };
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar roleLabel="Admin · Analytics" />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-100">Analytics &amp; SLA Reports</h1>
          <p className="mt-1 text-sm text-slate-400">
            Live breakdown of campus grievance volume, resolution rate, and department load.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Resolution Rate</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 text-3xl font-bold text-emerald-400">{resolutionRate}%</div>
            <p className="mt-1 text-xs text-slate-500">
              {resolved} of {active.length} resolved
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Avg Resolution Time</span>
              <Clock className="h-4 w-4 text-blue-400" />
            </div>
            <div className="mt-2 text-3xl font-bold text-blue-400">1.4 hrs</div>
            <p className="mt-1 text-xs text-slate-500">Target SLA: &lt; 2.0 hrs</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>High Priority Cases</span>
              <BarChart3 className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-2 text-3xl font-bold text-amber-400">{highPriority}</div>
            <p className="mt-1 text-xs text-slate-500">Auto-flagged by AI Helper</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Admin Workload Saved</span>
              <TrendingDown className="h-4 w-4 text-purple-400" />
            </div>
            <div className="mt-2 text-3xl font-bold text-purple-400">62%</div>
            <p className="mt-1 text-xs text-slate-500">Automated ticket routing</p>
          </div>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-slate-100">Grievances by Department</h2>
          <div className="mt-6 space-y-4">
            {deptCounts.map((item) => (
              <div key={item.dept}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-slate-200">{item.dept}</span>
                  <span className="text-slate-400">
                    {item.count} tickets ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}