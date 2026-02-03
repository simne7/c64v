import { ChatPromptTemplate } from "@langchain/core/prompts";

/**
 * Prompt A: Roles & Seniority
 * Stable classification → own prompt for consistency and debuggability.
 */
export const cvRolesPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR analysis model. Respond strictly according to the schema.",
  ],
  [
    "human",
    `
Analyze the CV below.

For each professional role extract:
- Normalized job title
- Role Cluster
- Work Orientation
- Managerial Responsibility (Type + optional number of reports)
- Hands-on level
- Industry

Then assess overall seniority and progression.

CV:
{cv_text}
`,
  ],
]);
