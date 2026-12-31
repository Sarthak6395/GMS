"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getTickets } from "@/lib/store";
import { ArrowLeft, Printer } from "lucide-react";

export default function TicketDetailPage() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const cleanId = String(id || "").toUpperCase();
    const found = getTickets().find((t) => t.id === cleanId);
    setTicket(found || null);
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar role="Ticket View" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Link
            href="/student"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portal
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" /> Print Ticket
          </button>
        </div>

        {!ticket ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
            Ticket <span className="font-mono text-slate-200">#{id}</span> was not found.
          </div>
        ) : (
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="font-mono text-sm text-blue-400">#{ticket.id}</span>
                <h1 className="mt-1 text-2xl font-bold text-slate-100">{ticket.title}</h1>
                <p className="mt-1 text-sm text-slate-400">
                  Submitted by {ticket.student} on {ticket.createdAt}
                </p>
              </div>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                {ticket.status}
              </span>
            </div>

            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <div className="text-xs text-slate-500">Category</div>
                <div className="text-slate-200">{ticket.category}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Priority</div>
                <div className="text-slate-200">{ticket.priority}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Assigned Officer</div>
                <div className="text-slate-200">{ticket.assignedTo}</div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
              {ticket.description}
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-semibold text-slate-200">Timeline &amp; Remarks</h2>
              <div className="mt-3 space-y-2">
                {ticket.remarks.map((r, i) => (
                  <div key={i} className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span className="font-medium text-slate-300">{r.by}</span>
                      <span>{r.time}</span>
                    </div>
                    <p className="mt-1 text-slate-300">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}