// Auth helpers
export const getUser = () => JSON.parse(localStorage.getItem("rf_user") || "null");
export const setUser = (user) => localStorage.setItem("rf_user", JSON.stringify(user));
export const removeUser = () => localStorage.removeItem("rf_user");

export const getUsers = () => JSON.parse(localStorage.getItem("rf_users") || "[]");
export const saveUsers = (users) => localStorage.setItem("rf_users", JSON.stringify(users));

// Resume helpers
export const getResumes = (userId) => {
  const all = JSON.parse(localStorage.getItem("rf_resumes") || "[]");
  return all.filter((r) => r.userId === userId);
};

export const saveResume = (resume) => {
  const all = JSON.parse(localStorage.getItem("rf_resumes") || "[]");
  const idx = all.findIndex((r) => r.id === resume.id);
  if (idx >= 0) all[idx] = resume;
  else all.push(resume);
  localStorage.setItem("rf_resumes", JSON.stringify(all));
};

export const deleteResume = (id) => {
  const all = JSON.parse(localStorage.getItem("rf_resumes") || "[]");
  localStorage.setItem("rf_resumes", JSON.stringify(all.filter((r) => r.id !== id)));
};

export const createEmptyResume = (userId) => ({
  id: Date.now().toString(),
  userId,
  title: "Untitled Resume",
  template: "modern",
  personalInfo: { name: "", email: "", phone: "", location: "", summary: "", linkedin: "", website: "" },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  createdAt: new Date().toISOString(),
});