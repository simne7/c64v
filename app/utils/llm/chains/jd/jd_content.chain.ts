import { gpt4o as llm } from "@/app/utils/llm/models";
import { jdContentPrompt } from "@/app/utils/llm/prompts/jd/content/content.prompt";
import { JdContentSchema } from "@/app/utils/llm/prompts/jd/content/content.schema";

export const jdContentChain = jdContentPrompt.pipe(
  llm.withStructuredOutput(JdContentSchema),
);
