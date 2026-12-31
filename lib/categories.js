// Order and artwork for the ten course categories.
export const categories = [
  ["Criminal Law & Procedure", "⚖️", "#1e3a8a", "The new criminal laws, arrest, bail and trial."],
  ["Investigation", "🔎", "#7c2d12", "FIR, crime scenes, statements and case building."],
  ["Forensic Science", "🔬", "#065f46", "Evidence, fingerprints and laboratory principles."],
  ["Cyber Crime & Digital Evidence", "💻", "#4c1d95", "Online fraud response and electronic evidence."],
  ["Leadership & Management", "⭐", "#92400e", "Briefings, decisions, teams and resources."],
  ["Crisis & Disaster Management", "🚨", "#991b1b", "Incident response, floods and coordination."],
  ["Ethics & Human Rights", "🤝", "#155e75", "Constitutional values and rights in practice."],
  ["Public Safety & Community Policing", "🏙️", "#166534", "Beats, traffic, women and child safety."],
  ["Private & Industrial Security", "🛡️", "#1f2937", "PSARA, access control and site security."],
  ["Aspirant & Professional Skills", "🎓", "#9d174d", "Reasoning, report writing and interviews."],
].map(([name, icon, color, blurb]) => ({ name, icon, color, blurb }));

export const category = (name) => categories.find((c) => c.name === name) || { name, icon: "📘", color: "#0b1f4d" };
