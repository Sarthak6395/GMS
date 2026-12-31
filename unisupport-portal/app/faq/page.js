"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How long does it take to get a response on a grievance?",
    a: "High-priority tickets (like admit card errors or duplicate fee deductions) are auto-flagged and answered within 1.4 hours on average under our active SLA.",
  },
  {
    q: "How does auto-routing work?",
    a: "When you pick a category—Exams, Fees, Hostel, Mess, Academics, or IT—the system assigns your ticket directly to that department's designated officer.",
  },
  {
    q: "Can I track my complaint without logging in again?",
    a: "Yes. Open the Track Ticket page and enter your unique Ticket ID (for example, GRV-8942) to see live status updates and staff remarks.",
  },
  {
    q: "My UPI fee deducted twice. What should I attach?",
    a: "Select the 'Fees' category and include your UPI transaction reference number and payment date in the description so Accounts can reconcile it faster.",
  },
  {
    q: "What if I am not satisfied with the resolution?",
    a: "Do not click 'Mark Solved'. You can escalate the issue directly to the officer listed in the Departments directory using your Ticket ID.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar role="Help Center" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Help Center &amp; FAQ</h1>
            <p className="text-sm text-slate-400">Quick answers before you submit a new ticket.</p>
          </div>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
                >
                  {item.q}
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-800 px-5 py-4 text-sm text-slate-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
          <p className="text-sm text-slate-300">Still need help with an issue?</p>
          <Link
            href="/student"
            className="mt-3 inline-block rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Submit a Grievance
          </Link>
        </div>
      </main>
    </div>
  );
}