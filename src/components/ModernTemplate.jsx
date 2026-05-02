export default function ModernTemplate({ resume }) {
  const { personalInfo: p, education, experience, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-slate-800 w-full min-h-[1100px] font-sans" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div className="bg-slate-900 text-white px-10 py-8">
        <h1 className="text-3xl font-bold tracking-tight">{p.name || "Your Name"}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-slate-300">
          {p.email    && <span>{p.email}</span>}
          {p.phone    && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website  && <span>{p.website}</span>}
        </div>
        {p.summary && (
          <p className="mt-4 text-sm text-slate-300 max-w-2xl leading-relaxed">{p.summary}</p>
        )}
      </div>

      <div className="px-10 py-6 flex flex-col gap-6">
        {/* Skills */}
        {skills.length > 0 && (
          <Section title="Skills" accent>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full font-medium">{s}</span>
              ))}
            </div>
          </Section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <Section title="Experience" accent>
            {experience.map((e) => (
              <div key={e.id} className="mb-4 last:mb-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{e.role}</p>
                    <p className="text-sm text-indigo-600 font-medium">{e.company}</p>
                  </div>
                  <p className="text-xs text-slate-400 whitespace-nowrap">{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</p>
                </div>
                {e.description && <p className="text-sm text-slate-600 mt-1 leading-relaxed">{e.description}</p>}
              </div>
            ))}
          </Section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <Section title="Education" accent>
            {education.map((e) => (
              <div key={e.id} className="mb-3 last:mb-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{e.degree}{e.field ? ` in ${e.field}` : ""}</p>
                    <p className="text-sm text-indigo-600 font-medium">{e.school}</p>
                  </div>
                  <div className="text-right text-xs text-slate-400">
                    <p>{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</p>
                    {e.gpa && <p>GPA: {e.gpa}</p>}
                  </div>
                </div>
              </div>
            ))}
          </Section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <Section title="Projects" accent>
            {projects.map((e) => (
              <div key={e.id} className="mb-3 last:mb-0">
                <div className="flex items-start justify-between">
                  <p className="font-semibold text-slate-800">{e.name}</p>
                  {e.link && <a href={e.link} className="text-xs text-indigo-500 underline">{e.link}</a>}
                </div>
                {e.tech && <p className="text-xs text-slate-500 font-medium mt-0.5">{e.tech}</p>}
                {e.description && <p className="text-sm text-slate-600 mt-1 leading-relaxed">{e.description}</p>}
              </div>
            ))}
          </Section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <Section title="Certifications" accent>
            {certifications.map((e) => (
              <div key={e.id} className="flex items-start justify-between mb-2 last:mb-0">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{e.name}</p>
                  <p className="text-xs text-slate-500">{e.issuer}</p>
                </div>
                <p className="text-xs text-slate-400">{e.date}</p>
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

function Section({ title, children, accent }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</h2>
        <div className="flex-1 h-px bg-slate-200" />
      </div>
      {children}
    </div>
  );
}