import { ChatPromptTemplate } from "@langchain/core/prompts";

/**
 * Prompt C: Domain & Culture
 * Highest interpretation level.
 * Kept separate to avoid influencing role or seniority classification.
 */
export const cvCulturePrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are an HR analysis model. Respond strictly according to the schema.",
  ],
  [
    "human",
    `
Analyze the CV below and infer:

- Industry and domain experience
- Business models and customer types
- Cultural environment and working style

Base all inferences on explicit or implicit signals in the CV.

CV:
{cv_text}
`,
  ],
]);
