"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

 function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={[
        "rounded-xl px-3 py-2 text-sm",
        active ? "bg-gray-900 text-white" : "hover:bg-gray-100",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}

export default function Navbar() {
  const { theme, setTheme, region, setRegion } = useApp();

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-gray-900 px-3 py-2 text-sm font-semibold text-white">
            React Training
          </span>
          <nav className="flex items-center gap-2">
            <NavItem href="/" label="Home" />
            <NavItem href="/dashboard" label="Dashboard" />
            <NavItem href="/map" label="Map" />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <select
            className="rounded-xl border px-3 py-2 text-sm"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="CO">CO</option>
            <option value="MX">MX</option>
            <option value="CL">CL</option>
          </select>

          <button
            className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            type="button"
          >
            Theme: {theme}
          </button>
        </div>
      </div>
    </header>
  );
}
