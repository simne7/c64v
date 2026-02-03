import { z } from "zod";

// Stable, taxonomic dimensions.
export const CvRolesAndSenioritySchema = z.object({
  roles: z.array(
    z.object({
      normalized_job_title: z.string(),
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
      hands_on_level: z.enum(["Low", "Medium", "High"]),
      experience_level: z.enum(["Junior", "Professional", "Senior", "Lead"]),
      industry: z.string(),
    }),
  ),
  seniority: z.object({
    total_years_experience: z.number(),
    seniority_level: z.enum(["Junior", "Professional", "Senior", "Lead"]),
    seniority_progression: z.string(),
    responsibility_growth: z.string(),
  }),
});
