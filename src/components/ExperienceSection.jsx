import { useState } from "react";
import { RiAddLine, RiDeleteBinLine, RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";

const empty = () => ({ id: Date.now().toString(), company: "", role: "", startDate: "", endDate: "", current: false, description: "" });

export default function ExperienceSection({ data, onChange }) {
  const [open, setOpen] = useState(null);

  const add = () => {
    const e = empty();
    onChange([...data, e]);
    setOpen(e.id);
  };

  const remove = (id) => onChange(data.filter((e) => e.id !== id));

  const update = (id, field, value) =>
    onChange(data.map((e) => e.id === id ? { ...e, [field]: value } : e));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-slate-800 dark:text-white">Experience</h2>
        <button onClick={add}
          className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium transition-colors">
          <RiAddLine size={14} /> Add
        </button>
      </div>

      {data.length === 0 && <p className="text-sm text-slate-400">No experience added yet.</p>}

      <div className="flex flex-col gap-3">
        {data.map((e) => (
          <div key={e.id} className="border border-slate-200 dark:border-slate-600 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-700/50 cursor-pointer"
              onClick={() => setOpen(open === e.id ? null : e.id)}>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {e.role || "New Role"}{e.company ? ` @ ${e.company}` : ""}
              </span>
              <div className="flex items-center gap-2">
                <button onClick={(ev) => { ev.stopPropagation(); remove(e.id); }}
                  className="text-red-400 hover:text-red-600 transition-colors">
                  <RiDeleteBinLine size={15} />
                </button>
                {open === e.id ? <RiArrowUpSLine size={16} className="text-slate-400" /> : <RiArrowDownSLine size={16} className="text-slate-400" />}
              </div>
            </div>

            {open === e.id && (
              <div className="p-4 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { f: "company",   label: "Company",    placeholder: "Google" },
                    { f: "role",      label: "Job Title",  placeholder: "Software Engineer" },
                    { f: "startDate", label: "Start Date", placeholder: "Jan 2022" },
                    { f: "endDate",   label: "End Date",   placeholder: "Present" },
                  ].map(({ f, label, placeholder }) => (
                    <div key={f}>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">{label}</label>
                      <input value={e[f]} onChange={(ev) => update(e.id, f, ev.target.value)}
                        placeholder={placeholder}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Description</label>
                  <textarea value={e.description} onChange={(ev) => update(e.id, "description", ev.target.value)}
                    rows={3} placeholder="Describe your responsibilities and achievements..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}