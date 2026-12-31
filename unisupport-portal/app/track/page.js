"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import { getTickets, saveTickets } from "@/lib/store";
import { Search, CheckCircle2 } from "lucide-react";

const STEPS = ["Submitted", "Under Review", "In Progress", "Resolved"];

function TrackContent() {
  const params = useSearchParams();
  const [tickets, setTickets] = useState([]);
  const [query, setQuery] = useState(params.get("id") || "GRV-8942");
  const [active, setActive] = useState(null);

  useEffect(() => {
    const list = getTickets();
    setTickets(list);
    const id = (params.get("id") || "GRV-8942").replace("#", "").trim().toUpperCase();
    setActive(list.find((t) => t.id === id) || list[0] || null);
  }, [params]);

  const handleSearch = (e) => {
    e.preventDefault();
    const id = query.replace("#", "").trim().toUpperCase();
    setActive(tickets.find((t) => t.id === id) || null);
  };

  const markResolved = () => {
    if (!active) return;
    const updated = tickets.map((t) =>
      t.id === active.id
        ? {
            ...t,
            status: "Resolved",
            remarks: [...t.remarks, { by: "Student", text: "Confirmed resolved.", time: "Just now" }],
          }
        : t
    );
    setTickets(updated);
    saveTickets(updated);
    setActive(updated.find((t) => t.id === active.id));
  };

  const stepIndex = active ? STEPS.indexOf(active.status) : -1;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <form onSubmit={handleSearch} className="mb-8 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Ticket ID (e.g., GRV-8942)"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500">
          Track
        </button>
      </form>

      {!active ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          No ticket found for <span className="font-mono text-slate-200">{query}</span>. Try{" "}
          <span className="font-mono text-blue-400">GRV-8942</span>.
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="font-mono text-sm text-blue-400">#{active.id}</span>
              <h1 className="mt-1 text-2xl font-semibold text-slate-100">{active.title}</h1>
              <p className="mt-1 text-sm text-slate-400">
                {active.category} · Assigned to {active.assignedTo}
              </p>
            </div>
            {active.status !== "Resolved" && (
              <button
                onClick={markResolved}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
              >
                <CheckCircle2 className="h-4 w-4" /> Mark Solved
              </button>
            )}
          </div>

          <div className="my-8 grid grid-cols-4 gap-2">
            {STEPS.map((step, i) => (
              <div key={step} className="text-center">
                <div
                  className={`mx-auto h-2 w-full rounded-full ${
                    i <= stepIndex ? "bg-blue-500" : "bg-slate-800"
                  }`}
                />
                <span className={`mt-2 block text-xs ${i <= stepIndex ? "text-blue-400" : "text-slate-500"}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>

          <p className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
            {active.description}
          </p>

          <div className="mt-6">
            <h2 className="text-sm font-semibold text-slate-200">Activity &amp; Remarks</h2>
            <div className="mt-3 space-y-2">
              {active.remarks.map((r, idx) => (
                <div key={idx} className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span className="font-medium text-slate-300">{r.by}</span>
                    <span>{r.time}</span>
                  </div>
                  <p className="mt-1 text-slate-300">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar role="Live Tracker" />
      <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading tracker...</div>}>
        <TrackContent />
      </Suspense>
    </div>
  );
}