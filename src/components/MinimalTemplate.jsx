export default function MinimalTemplate({ resume }) {
  const { personalInfo: p, education, experience, skills, projects, certifications } = resume;

  return (
    <div className="bg-white text-slate-800 w-full min-h-[1100px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="px-10 py-10">
        {/* Header */}
        <div className="border-b-2 border-slate-800 pb-5 mb-6">
          <h1 className="text-4xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            {p.name || "Your Name"}
          </h1>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-sm text-slate-500">
            {p.email    && <span>{p.email}</span>}
            {p.phone    && <span>· {p.phone}</span>}
            {p.location && <span>· {p.location}</span>}
            {p.linkedin && <span>· {p.linkedin}</span>}
            {p.website  && <span>· {p.website}</span>}
          </div>
          {p.summary && (
            <p className="mt-3 text-sm text-slate-600 max-w-2xl leading-relaxed">{p.summary}</p>
          )}
        </div>

        <div className="flex flex-col gap-6">
          {/* Skills */}
          {skills.length > 0 && (
            <MinSection title="Skills">
              <p className="text-sm text-slate-600">{skills.join(" · ")}</p>
            </MinSection>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <MinSection title="Experience">
              {experience.map((e) => (
                <div key={e.id} className="mb-4 last:mb-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-slate-800">{e.role}</p>
                      <p className="text-sm text-slate-500">{e.company}</p>
                    </div>
                    <p className="text-xs text-slate-400 whitespace-nowrap">{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</p>
                  </div>
                  {e.description && <p className="text-sm text-slate-600 mt-1 leading-relaxed">{e.description}</p>}
                </div>
              ))}
            </MinSection>
          )}

          {/* Education */}
          {education.length > 0 && (
            <MinSection title="Education">
              {education.map((e) => (
                <div key={e.id} className="mb-3 last:mb-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-slate-800">{e.degree}{e.field ? ` in ${e.field}` : ""}</p>
                      <p className="text-sm text-slate-500">{e.school}</p>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <p>{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</p>
                      {e.gpa && <p>GPA: {e.gpa}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </MinSection>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <MinSection title="Projects">
              {projects.map((e) => (
                <div key={e.id} className="mb-3 last:mb-0">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-slate-800">{e.name}</p>
                    {e.link && <a href={e.link} className="text-xs text-slate-400 underline">{e.link}</a>}
                  </div>
                  {e.tech && <p className="text-xs text-slate-400 mt-0.5">{e.tech}</p>}
                  {e.description && <p className="text-sm text-slate-600 mt-1 leading-relaxed">{e.description}</p>}
                </div>
              ))}
            </MinSection>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <MinSection title="Certifications">
              {certifications.map((e) => (
                <div key={e.id} className="flex items-start justify-between mb-2 last:mb-0">
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{e.name}</p>
                    <p className="text-xs text-slate-500">{e.issuer}</p>
                  </div>
                  <p className="text-xs text-slate-400">{e.date}</p>
                </div>
              ))}
            </MinSection>
          )}
        </div>
      </div>
    </div>
  );
}

function MinSection({ title, children }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{title}</h2>
      {children}
    </div>
  );
}