export interface CVJson {
  roles: {
    normalized_job_title: string;
    role_cluster: string;
    work_orientation: string;
    managerial_responsibility: {
      leadership_type: string;
      number_of_reports: number | null;
    };
    hands_on_level: string;
    experience_level: string;
    industry: string;
  }[];
  seniority: {
    total_years_experience: number;
    seniority_level: string;
    seniority_progression: string;
    responsibility_growth: string;
  };
  skills: {
    hard_skills: string[];
    soft_skills: string[];
    implicit_skills: string[];
    skill_context: {
      skill: string;
      context: string;
    }[];
  };
  tasks: {
    task_description: string;
    responsibility_level: "High" | "Medium" | "Low";
    frequency: "Core" | "Regular" | "Occasional" | null;
  }[];
  domain: {
    industries: string[];
    business_models: string[];
    customer_types: string[];
    market_logic: string;
  };
  culture: {
    company_types: string[];
    role_breadth: string;
    pace: string;
    ownership_level: string;
    hierarchy_exposure: string;
  };
}

export interface CVTextSnippets {
  roleText: string;
  seniorityText: string;
  skillsText: string;
  tasksText: string;
  domainText: string;
  cultureText: string;
}

export function normalizeCv(cv: CVJson): CVTextSnippets {
  // --- Role & Seniority ---
  const roleLines = cv.roles.map((role) => {
    const leadershipText =
      role.managerial_responsibility.leadership_type === "None"
        ? "No"
        : `Yes, manages ${role.managerial_responsibility.number_of_reports ?? "unspecified"} reports`;
    return `- ${role.normalized_job_title}: Work orientation: ${role.work_orientation}, Leadership: ${leadershipText}, Hands-on Level: ${role.hands_on_level}`;
  });

  const roleText = `
Candidate Roles:
${roleLines.join("\n")}
`.trim();

  const seniorityText = `
Candidate Seniority:
- Total Years Experience: ${cv.seniority.total_years_experience}
- Seniority Level: ${cv.seniority.seniority_level}
- Seniority Progression: ${cv.seniority.seniority_progression}
- Responsibility Growth: ${cv.seniority.responsibility_growth}
`.trim();

  // --- Skills & Tasks ---
  const formatSkills = (skills: string[], type: "Hard" | "Soft" | "Implicit") =>
    skills.map((s) => `- ${s} [${type}]`).join("\n");

  const skillContextText = cv.skills.skill_context
    .map((s) => `- ${s.skill}: ${s.context}`)
    .join("\n");

  const skillsText = `
Candidate Skills:
${formatSkills(cv.skills.hard_skills, "Hard")}
${formatSkills(cv.skills.soft_skills, "Soft")}
${formatSkills(cv.skills.implicit_skills, "Implicit")}

Skill Context / Usage:
${skillContextText}
`.trim();

  const formatTasks = (tasks: typeof cv.tasks) =>
    tasks
      .map(
        (t) =>
          `- ${t.task_description} [Responsibility: ${t.responsibility_level}, Frequency: ${t.frequency}]`,
      )
      .join("\n");

  const tasksText = `
Candidate Tasks:
${formatTasks(cv.tasks)}
`.trim();

  // --- Domain & Culture ---
  const domainText = `
Candidate Domain:
- Industries: ${cv.domain.industries.join(", ")}
- Business Models: ${cv.domain.business_models.join(", ")}
- Customer Types: ${cv.domain.customer_types.join(", ")}
- Market Logic: ${cv.domain.market_logic}
`.trim();

  const cultureText = `
Candidate Culture Fit:
- Company Types Experienced: ${cv.culture.company_types.join(", ")}
- Role Breadth: ${cv.culture.role_breadth}
- Work Pace: ${cv.culture.pace}
- Ownership Level: ${cv.culture.ownership_level}
- Hierarchy Exposure: ${cv.culture.hierarchy_exposure}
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
