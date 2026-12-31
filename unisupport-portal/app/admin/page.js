"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  getTickets,
  saveTickets,
  archiveTicket,
  deleteTicketPermanent,
  getUserRole,
} from "@/lib/store";
import { Trash2, Archive } from "lucide-react";

const STATUSES = ["Submitted", "Under Review", "In Progress", "Resolved", "Archived"];

export default function AdminConsole() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    if (getUserRole() !== "admin") {
      router.replace("/student");
      return;
    }
    setAuthorized(true);
    setTickets(getTickets());
  }, [router]);

  if (!authorized) return null;

  const updateStatus = (id, status) => {
    const updated = tickets.map((t) =>
      t.id === id
        ? {
            ...t,
            status,
            remarks: [
              ...t.remarks,
              { by: "Admin Staff", text: `Status updated to ${status}.`, time: "Just now" },
            ],
          }
        : t
    );
    setTickets(updated);
    saveTickets(updated);
  };

  const handleArchive = (id) => {
    setTickets(archiveTicket(id));
  };

  const handleDelete = (id) => {
    if (!window.confirm(`Permanently delete ticket #${id}? This cannot be undone.`)) return;
    setTickets(deleteTicketPermanent(id));
  };

  const activeTickets = tickets.filter((t) => t.status !== "Archived");
  const archivedCount = tickets.length - activeTickets.length;
  const resolved = activeTickets.filter((t) => t.status === "Resolved").length;
  const open = activeTickets.length - resolved;

  const baseList = showArchived ? tickets : activeTickets;
  const shown = filter === "All" ? baseList : baseList.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar roleLabel="Admin / Staff" />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="text-xs text-slate-400">Active Tickets</div>
            <div className="mt-1 text-3xl font-bold text-slate-100">{activeTickets.length}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="text-xs text-slate-400">Open / Active</div>
            <div className="mt-1 text-3xl font-bold text-amber-400">{open}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="text-xs text-slate-400">Resolved</div>
            <div className="mt-1 text-3xl font-bold text-emerald-400">{resolved}</div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="text-xs text-slate-400">Archived</div>
            <div className="mt-1 text-3xl font-bold text-slate-300">{archivedCount}</div>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {["All", "Exams", "Fees", "Hostel", "Mess", "Academics", "IT"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? "bg-blue-600 text-white"
                    : "border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowArchived((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              showArchived
                ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            {showArchived ? "Hide Archived" : `Show Archived (${archivedCount})`}
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Issue</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Officer</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {shown.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    No tickets found in this view.
                  </td>
                </tr>
              ) : (
                shown.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-mono text-xs text-blue-400">
                      <Link href={`/tickets/${t.id}`} className="hover:underline">
                        #{t.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-200">{t.title}</div>
                      <div className="text-xs text-slate-400">{t.student}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{t.category}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-200">
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">{t.assignedTo}</td>
                    <td className="px-4 py-3">
                      <select
                        value={t.status}
                        onChange={(e) => updateStatus(t.id, e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {t.status !== "Archived" && (
                          <button
                            onClick={() => handleArchive(t.id)}
                            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-amber-300"
                            title="Archive Ticket"
                          >
                            <Archive className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                          title="Delete Permanently"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}