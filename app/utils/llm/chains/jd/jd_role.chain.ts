import { gpt4o as llm } from "@/app/utils/llm/models";
import { rolePrompt } from "@/app/utils/llm/prompts/jd/role/role.prompt";
import { JdRoleSchema } from "@/app/utils/llm/prompts/jd/role/role.schema";

export const jdRoleChain = rolePrompt.pipe(
  llm.withStructuredOutput(JdRoleSchema),
);
