const fields = [
  { name: "name",     label: "Full Name",       placeholder: "John Doe" },
  { name: "email",    label: "Email",            placeholder: "john@example.com" },
  { name: "phone",    label: "Phone",            placeholder: "+1 234 567 8901" },
  { name: "location", label: "Location",         placeholder: "New York, USA" },
  { name: "linkedin", label: "LinkedIn URL",     placeholder: "linkedin.com/in/johndoe" },
  { name: "website",  label: "Website/Portfolio",placeholder: "johndoe.dev" },
];

export default function PersonalInfo({ data, onChange }) {
  const handle = (e) => onChange({ ...data, [e.target.name]: e.target.value });

  return (
    <div>
      <h2 className="font-semibold text-slate-800 dark:text-white mb-4">Personal Information</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{f.label}</label>
            <input name={f.name} value={data[f.name] || ""} onChange={handle}
              placeholder={f.placeholder}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        ))}
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Professional Summary</label>
        <textarea name="summary" value={data.summary || ""} onChange={handle} rows={4}
          placeholder="Write a short summary about yourself..."
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
      </div>
    </div>
  );
}