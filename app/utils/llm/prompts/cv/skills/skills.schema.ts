import { z } from "zod";

/**
 * Extractive + interpretative.
 */
export const CvSkillsAndTasksSchema = z.object({
  skills: z.object({
    hard_skills: z.array(z.string()),
    soft_skills: z.array(z.string()),
    implicit_skills: z.array(z.string()),
    skill_context: z.array(
      z.object({
        skill: z.string(),
        context: z.string(),
      }),
    ),
  }),
  tasks: z.array(
    z.object({
      task_description: z.string(),
      responsibility_level: z.enum(["Low", "Medium", "High"]),
      frequency: z.enum(["Occasional", "Regular", "Core"]).nullable(),
    }),
  ),
});
