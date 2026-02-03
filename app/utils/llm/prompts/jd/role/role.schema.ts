import { z } from "zod";

// Schema for role & structural info (based on taxonomies)
export const JdRoleSchema = z.object({
  role_cluster: z.enum(["ic", "team lead", "head/director", "executive"]),
  work_orientation: z.enum([
    "Operational",
    "Operational + strategic", // includes "tactical"
    "Strategic",
  ]),
  managerial_responsibility: z.object({
    leadership_type: z.enum(["None", "Informal", "Formal"]),
    number_of_reports: z.number().nullable(),
  }),
  experience_level: z.enum(["Junior", "Professional", "Senior", "Lead"]),
  industry: z.string(),
});
