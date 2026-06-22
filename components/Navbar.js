"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Settings } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import ToothLogo from "@/components/Logo";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/citas", label: "Citas" },
  { href: "/pacientes", label: "Pacientes" },
  { href: "/reportes", label: "Reportes" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between gap-4 rounded-full bg-white px-6 py-3 shadow-sm">
      <div className="flex items-center gap-8">
        <Link href="/dashboard" className="flex items-center gap-2">
          <ToothLogo className="h-7 w-7 text-[#2B6CB0]" />
          <span className="text-sm font-bold tracking-wide text-gray-800">
            DENTAL HUB
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gray-100 text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-colors hover:bg-gray-100"
          aria-label="Configuración"
        >
          <Settings className="h-4 w-4" />
        </button>

        <div className="group relative">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2B6CB0] text-xs font-semibold text-white">
              {user?.shortName?.charAt(0) || "U"}
            </span>
            {user?.shortName || "Usuario"}
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </button>

          <div className="invisible absolute right-0 top-full z-20 mt-2 min-w-[140px] rounded-2xl bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
            <button
              type="button"
              onClick={logout}
              className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
