"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  DEPARTMENTS,
  getTickets,
  saveTickets,
  deleteTicketPermanent,
  analyzeGrievanceAI,
} from "@/lib/store";
import { Sparkles, Send, ArrowRight, Trash2 } from "lucide-react";

export default function StudentPortal() {
  const [tickets, setTickets] = useState([]);
  const [category, setCategory] = useState("Exams");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [aiPreview, setAiPreview] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setTickets(getTickets());
  }, []);

  const handleAI = () => {
    if (!title && !description) return;
    setAiPreview(analyzeGrievanceAI(title, description));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const ai = aiPreview || analyzeGrievanceAI(title, description);
    const nextNum = 8943 + tickets.length;
    const dept = DEPARTMENTS[category];

    const newTicket = {
      id: `GRV-${nextNum}`,
      student: "Sarthak",
      category,
      title: title.trim(),
      description: description.trim(),
      status: "Submitted",
      priority: ai.priority,
      assignedTo: dept.officer,
      summary: ai.summary,
      createdAt: new Date().toLocaleString(),
      remarks: [{ by: "System", text: `Auto-routed to ${dept.officer}.`, time: "Just now" }],
    };

    const updated = [newTicket, ...tickets];
    setTickets(updated);
    saveTickets(updated);
    setTitle("");
    setDescription("");
    setAiPreview(null);
    setToast(`Ticket #${newTicket.id} submitted & routed to ${dept.officer}`);
    setTimeout(() => setToast(""), 4500);
  };

  const handleWithdraw = (id) => {
    if (!window.confirm(`Withdraw ticket #${id}?`)) return;
    setTickets(deleteTicketPermanent(id));
    setToast(`Ticket #${id} withdrawn.`);
    setTimeout(() => setToast(""), 3500);
  };

  const myTickets = tickets.filter(
    (t) => t.student === "Sarthak" && t.status !== "Archived"
  );

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar role="Student · Sarthak" />
      <main className="mx-auto max-w-6xl px-4 py-8">
        {toast && (
          <div className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            {toast}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-5">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 lg:col-span-3">
            <h1 className="text-xl font-semibold text-slate-100">Submit a New Grievance</h1>
            <p className="mt-1 text-sm text-slate-400">
              Your complaint will be automatically routed to the assigned department officer.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                >
                  {Object.keys(DEPARTMENTS).map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Issue Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Admit card subject code mismatch"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Description</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain the issue in detail..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              {aiPreview && (
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3 text-sm text-indigo-200">
                  <div className="font-medium">Detected Priority: {aiPreview.priority}</div>
                  <div className="mt-0.5 text-xs text-indigo-300">{aiPreview.summary}</div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAI}
                  className="inline-flex items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300 hover:bg-indigo-500/20"
                >
                  <Sparkles className="h-4 w-4" /> AI Smart Helper
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" /> Submit Ticket
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-100">My Recent Tickets</h2>
            <div className="mt-4 space-y-3">
              {myTickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4 transition hover:border-blue-500/50"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-blue-400">#{t.id}</span>
                    <span>{t.status}</span>
                  </div>
                  <Link href={`/track?id=${t.id}`} className="mt-1 block text-sm font-medium text-slate-200 hover:text-blue-400">
                    {t.title}
                  </Link>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                    <span>
                      {t.category} · {t.priority}
                    </span>
                    <div className="flex items-center gap-3">
                      {t.status === "Submitted" && (
                        <button
                          onClick={() => handleWithdraw(t.id)}
                          className="inline-flex items-center gap-1 text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Withdraw
                        </button>
                      )}
                      <Link href={`/track?id=${t.id}`} className="hover:text-slate-200">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}