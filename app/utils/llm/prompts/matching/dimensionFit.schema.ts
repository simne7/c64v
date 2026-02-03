import { z } from "zod";
export const DimensionFitSchema = z.object({
  score: z.number().min(0).max(1),
  confidence: z.number().min(0).max(1),
  missing_information: z.array(z.string()),
});
