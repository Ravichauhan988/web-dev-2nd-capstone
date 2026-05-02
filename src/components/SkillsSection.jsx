import { useState } from "react";
import { RiAddLine, RiCloseLine } from "react-icons/ri";

export default function SkillsSection({ data, onChange }) {
  const [input, setInput] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (!trimmed || data.includes(trimmed)) return;
    onChange([...data, trimmed]);
    setInput("");
  };

  const remove = (skill) => onChange(data.filter((s) => s !== skill));

  return (
    <div>
      <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Skills</h2>
      <div className="flex gap-2 mb-4">
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="e.g. React, Python, Figma"
          className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        <button onClick={add}
          className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
          <RiAddLine size={16} /> Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.map((skill) => (
          <span key={skill}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
            {skill}
            <button onClick={() => remove(skill)} className="hover:text-red-500 transition-colors">
              <RiCloseLine size={14} />
            </button>
          </span>
        ))}
        {data.length === 0 && <p className="text-sm text-slate-400">No skills added yet.</p>}
      </div>
    </div>
  );
}