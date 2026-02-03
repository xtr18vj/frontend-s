"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { href: "/", label: "Dashboard", icon: "🏠" },
  { href: "/organization/create", label: "Create Org", icon: "🏢" },
  { href: "/team/invite", label: "Invite Team", icon: "✉️" },
  { href: "/team/roles", label: "Assign Roles", icon: "🛡️" },
  { href: "/team", label: "Team List", icon: "👥" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  if (!mounted) {
    return (
      <aside className="fixed left-0 top-0 h-full w-64 bg-deep-navy text-white p-6 shadow-neubrutalist-lg z-50">
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">ProjectHub</h1>
          <p className="text-sky-blue text-sm mt-1">Team Management</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-deep-navy text-white p-6 shadow-neubrutalist-lg z-50">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-black tracking-tight">ProjectHub</h1>
        <p className="text-sky-blue text-sm mt-1">Team Management</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-md font-bold transition-all duration-200 border-2 ${
                isActive
                  ? "bg-sky-blue/20 border-white text-white"
                  : "border-transparent hover:bg-sky-blue/10 hover:border-sky-blue/50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="absolute bottom-24 left-6 right-6">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-sky-blue/20 border-2 border-sky-blue rounded-md font-bold hover:bg-sky-blue/30 transition-colors"
        >
          {theme === "light" ? "🌙" : "☀️"}
          <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
        </button>
      </div>

      {/* Help Box */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-sky-blue/20 border-2 border-sky-blue rounded-md p-4">
          <p className="text-sm font-bold">Need Help?</p>
          <p className="text-xs text-light-text mt-1">Check our documentation</p>
        </div>
      </div>
    </aside>
  );
}
