"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShieldCheck, LogOut } from "lucide-react";
import { clearUserRole, getUserRole } from "@/lib/store";

function NavbarInner({ roleLabel }) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState("student");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setRole(getUserRole());
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  const isAdmin = role === "admin";

  const linkClass = (path) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  const handleLogout = () => {
    clearUserRole();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
            <ShieldCheck className="h-5 w-5" />
          </span>
          UniSupport Portal
        </Link>

        <nav className="flex items-center gap-2">
          {!isAdmin && (
            <Link href="/student" className={linkClass("/student")}>
              Student Portal
            </Link>
          )}
          <Link href="/track" className={linkClass("/track")}>
            Track Ticket
          </Link>
          <Link href="/departments" className={linkClass("/departments")}>
            Departments
          </Link>
          <Link href="/faq" className={linkClass("/faq")}>
            FAQ
          </Link>

          {isAdmin && (
            <>
              <Link href="/admin" className={linkClass("/admin")}>
                Admin Console
              </Link>
              <Link href="/analytics" className={linkClass("/analytics")}>
                Analytics
              </Link>
            </>
          )}

          <span className="ml-2 hidden rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300 sm:inline">
            {roleLabel || (isAdmin ? "Admin / Staff" : "Student · Sarthak")}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="ml-1 rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
            title="Switch Role / Logout"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </header>
  );
}

function NavbarFallback({ roleLabel }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="flex items-center gap-2 font-semibold text-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
            <ShieldCheck className="h-5 w-5" />
          </span>
          UniSupport Portal
        </span>
        <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
          {roleLabel || "Loading..."}
        </span>
      </div>
    </header>
  );
}

export default function Navbar({ roleLabel }) {
  return (
    <Suspense fallback={<NavbarFallback roleLabel={roleLabel} />}>
      <NavbarInner roleLabel={roleLabel} />
    </Suspense>
  );
}