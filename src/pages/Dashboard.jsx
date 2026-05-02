import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { getResumes, saveResume, deleteResume, createEmptyResume } from "../utils/storage";
import { RiAddLine, RiEditLine, RiEyeLine, RiDeleteBinLine, RiFileTextLine } from "react-icons/ri";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState(() => getResumes(user.id));

  const handleCreate = () => {
    const r = createEmptyResume(user.id);
    saveResume(r);
    setResumes(getResumes(user.id));
    toast.success("New resume created!");
    navigate(`/builder/${r.id}`);
  };

  const handleDelete = (id) => {
    deleteResume(id);
    setResumes(getResumes(user.id));
    toast.success("Resume deleted.");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
            Welcome, {user.name} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your resumes below.
          </p>
        </div>
        <button onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
          <RiAddLine size={18} /> New Resume
        </button>
      </div>

      {/* Empty state */}
      {resumes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-600">
          <RiFileTextLine size={40} className="text-slate-300 dark:text-slate-500" />
          <p className="text-slate-500 dark:text-slate-400 font-medium">No resumes yet.</p>
          <button onClick={handleCreate}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
            Create your first resume
          </button>
        </div>
      )}

      {/* Resume cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {resumes.map((r) => (
          <div key={r.id}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-indigo-600">
                  <RiFileTextLine size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white text-sm leading-tight">
                    {r.title || "Untitled Resume"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full capitalize">
                {r.template}
              </span>
            </div>

            <div className="text-xs text-slate-400 dark:text-slate-500">
              {r.personalInfo?.name || "No name set"} · {r.experience?.length ?? 0} exp · {r.skills?.length ?? 0} skills
            </div>

            <div className="flex gap-2 pt-1">
              <button onClick={() => navigate(`/builder/${r.id}`)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-300 hover:text-indigo-600 rounded-lg transition-colors">
                <RiEditLine size={14} /> Edit
              </button>
              <button onClick={() => navigate(`/preview/${r.id}`)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-300 hover:text-indigo-600 rounded-lg transition-colors">
                <RiEyeLine size={14} /> Preview
              </button>
              <button onClick={() => handleDelete(r.id)}
                className="flex items-center justify-center px-3 py-2 text-xs font-medium bg-red-50 dark:bg-red-900/20 hover:bg-red-100 text-red-500 rounded-lg transition-colors">
                <RiDeleteBinLine size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}