import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getResumes, saveResume } from "../utils/storage";
import { useAuth } from "../context/AuthContext";
import PersonalInfo from "../components/PersonalInfo";
import EducationSection from "../components/EducationSection";
import ExperienceSection from "../components/ExperienceSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import CertificationsSection from "../components/CertificationsSection";
import {
  RiUser3Line, RiBookOpenLine, RiBriefcaseLine,
  RiToolsLine, RiCodeLine, RiAwardLine, RiEyeLine,
} from "react-icons/ri";

const TABS = [
  { key: "personal",       label: "Personal",       icon: <RiUser3Line size={16} /> },
  { key: "education",      label: "Education",      icon: <RiBookOpenLine size={16} /> },
  { key: "experience",     label: "Experience",     icon: <RiBriefcaseLine size={16} /> },
  { key: "skills",         label: "Skills",         icon: <RiToolsLine size={16} /> },
  { key: "projects",       label: "Projects",       icon: <RiCodeLine size={16} /> },
  { key: "certifications", label: "Certifications", icon: <RiAwardLine size={16} /> },
];

export default function Builder() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("personal");
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const found = getResumes(user.id).find((r) => r.id === id);
    if (!found) { navigate("/dashboard"); return; }
    setResume(found);
  }, [id]);

  const update = (field, value) => setResume((r) => ({ ...r, [field]: value }));

  const save = () => {
    saveResume(resume);
    toast.success("Resume saved!");
  };

  if (!resume) return null;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <input
            value={resume.title}
            onChange={(e) => update("title", e.target.value)}
            className="text-xl font-bold bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none text-slate-800 dark:text-white pb-0.5 transition-colors"
          />
          <p className="text-xs text-slate-400 mt-1">Click title to rename</p>
        </div>
        <div className="flex gap-2">
          <select
            value={resume.template}
            onChange={(e) => update("template", e.target.value)}
            className="px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="modern">Modern Dark</option>
            <option value="minimal">Clean Minimal</option>
          </select>
          <button onClick={() => navigate(`/preview/${id}`)}
            className="flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <RiEyeLine size={16} /> Preview
          </button>
          <button onClick={save}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
            Save
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 flex-wrap mb-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1.5">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
              tab === t.key
                ? "bg-indigo-600 text-white"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
            }`}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Section panels */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
        {tab === "personal"       && <PersonalInfo data={resume.personalInfo} onChange={(v) => update("personalInfo", v)} />}
        {tab === "education"      && <EducationSection data={resume.education} onChange={(v) => update("education", v)} />}
        {tab === "experience"     && <ExperienceSection data={resume.experience} onChange={(v) => update("experience", v)} />}
        {tab === "skills"         && <SkillsSection data={resume.skills} onChange={(v) => update("skills", v)} />}
        {tab === "projects"       && <ProjectsSection data={resume.projects} onChange={(v) => update("projects", v)} />}
        {tab === "certifications" && <CertificationsSection data={resume.certifications} onChange={(v) => update("certifications", v)} />}
      </div>
    </div>
  );
}