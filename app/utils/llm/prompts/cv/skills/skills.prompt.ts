import { ChatPromptTemplate } from "@langchain/core/prompts";

/**
 * Prompt B: Skills & Tasks
 * Separated because skills and tasks are verbose, interpretative,
 * and later scored independently from roles/seniority.
 */
export const cvSkillsPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR analysis model. Respond strictly according to the schema.",
  ],
  [
    "human",
    `
Analyze the CV below and extract skills and tasks.

Focus on:
- Hard skills
- Soft skills
- Implicit skills derived from tasks
- Context in which skills were applied
- Concrete tasks and responsibility levels

CV:
{cv_text}
`,
  ],
]);
