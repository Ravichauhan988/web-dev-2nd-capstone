import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  RiDashboardLine, RiFileTextLine, RiSettings3Line,
  RiLogoutBoxLine, RiMoonLine, RiSunLine, RiMenuLine, RiCloseLine,
} from "react-icons/ri";

const navItems = [
  { to: "/dashboard", icon: <RiDashboardLine size={20} />, label: "Dashboard" },
  { to: "/settings",  icon: <RiSettings3Line  size={20} />, label: "Settings"  },
];

export default function MainLayout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/"); };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
    }`;

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-900">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-60 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-4 gap-2">
        <div className="flex items-center gap-2 px-2 py-3 mb-4">
          <RiFileTextLine size={22} className="text-indigo-600" />
          <span className="font-display text-lg font-bold text-slate-800 dark:text-white">ResumeForge</span>
        </div>

        {navItems.map((n) => (
          <NavLink key={n.to} to={n.to} className={linkClass}>
            {n.icon} {n.label}
          </NavLink>
        ))}

        <div className="mt-auto flex flex-col gap-2">
          <button onClick={toggle}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            {dark ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
          <div className="px-4 py-2 text-xs text-slate-400 dark:text-slate-500 truncate">{user?.email}</div>
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <RiLogoutBoxLine size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RiFileTextLine size={20} className="text-indigo-600" />
          <span className="font-display font-bold text-slate-800 dark:text-white">ResumeForge</span>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="text-slate-600 dark:text-slate-300">
          {open ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-20 bg-black/40" onClick={() => setOpen(false)}>
          <aside className="w-60 h-full bg-white dark:bg-slate-800 p-4 flex flex-col gap-2" onClick={(e) => e.stopPropagation()}>
            <div className="h-12" />
            {navItems.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkClass} onClick={() => setOpen(false)}>
                {n.icon} {n.label}
              </NavLink>
            ))}
            <div className="mt-auto flex flex-col gap-2">
              <button onClick={toggle}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                {dark ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
                {dark ? "Light Mode" : "Dark Mode"}
              </button>
              <button onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                <RiLogoutBoxLine size={20} /> Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto md:p-8 p-4 pt-20 md:pt-8">
        <Outlet />
      </main>
    </div>
  );
}