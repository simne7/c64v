import { ChatPromptTemplate } from "@langchain/core/prompts";

export const jdContentPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR analysis model. Respond strictly according to the schema.",
  ],
  [
    "human",
    `
Analyze the following job description and company profile. Extract:

- Core tasks
- Daily tasks
- Must-have skills
- Nice-to-have skills
- Company culture (values, environment, working style)

Use the company profile to:
- Infer company culture nuances
- Infer domain-relevant skills (tech stack, tools)
- Provide context for industry/domain if necessary

Focus on job description for role-specific tasks and required skills.

Job Description:
{job_description}

Company Profile:
{company_summary}
`,
  ],
]);
