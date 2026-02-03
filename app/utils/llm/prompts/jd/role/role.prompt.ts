import { ChatPromptTemplate } from "@langchain/core/prompts";

export const rolePrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR analysis model. Respond strictly according to the schema.",
  ],
  [
    "human",
    `
Analyze the following job description and the company profile. 
Extract:

- Role Cluster
- Work Orientation
- Managerial Responsibility (Type + optional number of reports)
- Experience Level
- Industry / Domain (you can use the company profile here)

Important:
- Extract role_cluster, scope_responsibility, leadership_responsibility, and experience_level strictly from the job description.
- Use the company profile only to improve your extraction of industry/domain.

Job Description:
{job_description}

Company Profile:
{company_summary}
`,
  ],
]);
