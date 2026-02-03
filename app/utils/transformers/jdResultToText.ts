export interface JDJson {
  role_cluster: string;
  work_orientation: string;
  managerial_responsibility: {
    leadership_type: string;
    number_of_reports: number | null;
  };
  experience_level: string;
  industry: string;
  tasks: {
    core_tasks: string[];
    daily_tasks: string[];
  };
  skills: {
    must_have: string[];
    nice_to_have: string[];
  };
  company_culture: string[];
}

export interface JDTextSnippets {
  roleText: string;
  seniorityText: string;
  skillsText: string;
  tasksText: string;
  domainText: string;
  cultureText: string;
}

export function normalizeJd(jd: JDJson): JDTextSnippets {
  // --- Role & Seniority ---
  const leadershipText =
    jd.managerial_responsibility.leadership_type === "None"
      ? "No"
      : `Yes, manages ${jd.managerial_responsibility.number_of_reports ?? "unspecified"} reports`;
  const roleText = `
Job Role Summary:
- Role Cluster: ${jd.role_cluster}
- Work orientation: ${jd.work_orientation}
- Leadership: ${leadershipText}
`.trim();

  const seniorityText = `
Job Seniority Requirements:
- Experience Level: ${jd.experience_level}
`.trim();

  // --- Skills & Tasks ---
  const formatSkills = (skills: string[], type: "core" | "supporting") =>
    skills.map((s) => `- ${s} [${type}]`).join("\n");

  const skillsText = `
Job Skills:
${formatSkills(jd.skills.must_have, "core")}
${formatSkills(jd.skills.nice_to_have, "supporting")}
`.trim();

  const formatTasks = (tasks: string[], type: "main" | "secondary") =>
    tasks.map((t) => `- ${t} [${type}]`).join("\n");

  const tasksText = `
Job Tasks:
Core Tasks:
${formatTasks(jd.tasks.core_tasks, "main")}

Daily Tasks:
${formatTasks(jd.tasks.daily_tasks, "secondary")}
`.trim();

  // --- Domain & Culture ---
  const domainText = `
Job Domain:
- Industry: ${jd.industry}
- Business Model: B2B/B2C
- Customer Types: SMB, Mid-Market, Enterprise
`.trim();

  const cultureText = `
Company Culture:
${jd.company_culture.map((c) => `- ${c}`).join("\n")}
`.trim();

  return {
    roleText,
    seniorityText,
    skillsText,
    tasksText,
    domainText,
    cultureText,
  };
}
