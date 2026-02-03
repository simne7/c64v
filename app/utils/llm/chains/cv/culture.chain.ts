import { gpt4o as llm } from "@/app/utils/llm/models";
import {
  cvCulturePrompt,
  CvDomainAndCultureSchema,
} from "@/app/utils/llm/prompts/cv";

export const cvCultureChain = cvCulturePrompt.pipe(
  llm.withStructuredOutput(CvDomainAndCultureSchema),
);
