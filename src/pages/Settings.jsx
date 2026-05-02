import { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { getUsers, saveUsers } from "../utils/storage";
import { RiMoonLine, RiSunLine } from "react-icons/ri";

export default function Settings() {
  const { user } = useAuth();
  const { dark, toggle } = useTheme();
  const [name, setName] = useState(user.name);

  const saveName = () => {
    if (!name.trim()) return toast.error("Name cannot be empty.");
    const users = getUsers();
    const updated = users.map((u) => u.id === user.id ? { ...u, name } : u);
    saveUsers(updated);
    toast.success("Name updated!");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Settings</h1>

      {/* Profile */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-5">
        <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Profile</h2>
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Display Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input value={user.email} disabled
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 text-slate-400 text-sm cursor-not-allowed" />
          </div>
          <button onClick={saveName}
            className="self-start px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
        <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Theme</p>
            <p className="text-xs text-slate-400 mt-0.5">{dark ? "Dark mode is on" : "Light mode is on"}</p>
          </div>
          <button onClick={toggle}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium transition-colors">
            {dark ? <RiSunLine size={18} /> : <RiMoonLine size={18} />}
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </div>
  );
}