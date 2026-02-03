import { gpt4o as llm } from "@/app/utils/llm/models";
import {
  CvSkillsAndTasksSchema,
  cvSkillsPrompt,
} from "@/app/utils/llm/prompts/cv";

export const cvSkillsChain = cvSkillsPrompt.pipe(
  llm.withStructuredOutput(CvSkillsAndTasksSchema),
);
