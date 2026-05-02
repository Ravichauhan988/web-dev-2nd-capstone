import { Link } from "react-router-dom";
import { RiFileTextLine, RiEditLine, RiDownloadLine, RiEyeLine } from "react-icons/ri";

const features = [
  { icon: <RiEditLine size={24} />, title: "Easy Builder", desc: "Fill in sections step by step with a clean form interface." },
  { icon: <RiEyeLine size={24} />, title: "Live Preview", desc: "See your resume update in real time as you type." },
  { icon: <RiDownloadLine size={24} />, title: "PDF Export", desc: "Print or save your resume as PDF with one click." },
  { icon: <RiFileTextLine size={24} />, title: "Multiple Resumes", desc: "Create and manage several resumes from your dashboard." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <RiFileTextLine size={22} className="text-indigo-600" />
          <span className="font-display text-xl font-bold">ResumeForge</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors">
            Login
          </Link>
          <Link to="/signup" className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 gap-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full">
          Free Resume Builder
        </span>
        <h1 className="font-display text-5xl md:text-6xl font-bold text-slate-900 dark:text-white max-w-2xl leading-tight">
          Build Your Perfect Resume in Minutes
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl text-lg">
          ResumeForge helps you create professional resumes with clean templates, live preview, and easy PDF export.
        </p>
        <div className="flex gap-4 mt-2">
          <Link to="/signup" className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Create Your Resume
          </Link>
          <Link to="/login" className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 flex gap-4">
            <div className="text-indigo-600 mt-1 shrink-0">{f.icon}</div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-1">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-400 pb-8">
        © {new Date().getFullYear()} ResumeForge. Built for college capstone.
      </footer>
    </div>
  );
}