import { z } from "zod";

// Schema for content & culture info (interpretation)
export const JdContentSchema = z.object({
  tasks: z.object({
    core_tasks: z
      .array(z.string())
      .describe("Core responsibilities of the role"),
    daily_tasks: z.array(z.string()).describe("Typical daily work tasks"),
  }),
  skills: z.object({
    must_have: z.array(z.string()),
    nice_to_have: z.array(z.string()),
  }),
  company_culture: z
    .array(z.string())
    .describe("Values, work environment, and company culture traits"),
});
