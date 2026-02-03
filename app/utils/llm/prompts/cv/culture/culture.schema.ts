import { z } from "zod";

/**
 * Highly contextual and interpretative.
 */
export const CvDomainAndCultureSchema = z.object({
  domain: z.object({
    industries: z.array(z.string()),
    business_models: z.array(z.enum(["B2B", "B2C", "B2B2C"])),
    customer_types: z.array(z.string()),
    market_logic: z.string(),
  }),
  culture: z.object({
    company_types: z.array(z.enum(["Startup", "SME", "Enterprise"])),
    role_breadth: z.enum(["Specialist", "Generalist", "Mixed"]),
    pace: z.enum(["Low", "Medium", "High"]),
    ownership_level: z.enum(["Low", "Medium", "High"]),
    hierarchy_exposure: z.enum(["Flat", "Moderate", "Hierarchical"]),
  }),
});
