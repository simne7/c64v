import { gpt4o as llm } from "@/app/utils/llm/models";
import {
  CvRolesAndSenioritySchema,
  cvRolesPrompt,
} from "@/app/utils/llm/prompts/cv";

export const cvRolesChain = cvRolesPrompt.pipe(
  llm.withStructuredOutput(CvRolesAndSenioritySchema),
);
