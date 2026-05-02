import { Link } from "react-router-dom";
import { RiFileTextLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 text-center px-4 gap-5">
      <RiFileTextLine size={48} className="text-indigo-300" />
      <h1 className="text-6xl font-display font-bold text-slate-800 dark:text-white">404</h1>
      <p className="text-slate-500 dark:text-slate-400 text-lg">Oops! Page not found.</p>
      <Link to="/"
        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm transition-colors">
        Go Home
      </Link>
    </div>
  );
}