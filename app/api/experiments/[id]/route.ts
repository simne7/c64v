import { gpt4o } from "@/app/utils/llm/models";
import { DimensionFitSchema } from "@/app/utils/llm/prompts/matching/dimensionFit.schema";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import {
  cvRolesChain,
  cvSkillsChain,
  cvCultureChain,
} from "@/app/utils/llm/chains/cv";
import { jdContentChain, jdRoleChain } from "@/app/utils/llm/chains/jd";
import { createClient } from "@/app/utils/supabase/server";
import { normalizeCv as doNormalizeCv } from "@/app/utils/transformers/cvResultToText";
import { normalizeJd as doNormalizeJd } from "@/app/utils/transformers/jdResultToText";
import { DimensionPrefix } from "@/app/utils/supabase/types";

// Chains are intentionally executed in parallel.
// They are independent by design to minimize latency and
// to keep role, skill, and cultural signals decoupled.
const normalizeCv = async (cvText: string) => {
  const [roleResult, skillsResult, cultureResult] = await Promise.all([
    cvRolesChain.invoke({ cv_text: cvText }),
    cvSkillsChain.invoke({ cv_text: cvText }),
    cvCultureChain.invoke({ cv_text: cvText }),
  ]);
  const cvResult = {
    ...roleResult,
    ...skillsResult,
    ...cultureResult,
  };
  const normalizedCvResult = doNormalizeCv(cvResult);
  return {
    cvResult,
    normalizedCvResult,
  };
};

const normalizeJd = async (jobDescription: string, companySummary: string) => {
  const [roleResult, contentResult] = await Promise.all([
    // Role & Structure Chain
    jdRoleChain.invoke({
      job_description: jobDescription,
      company_summary: companySummary,
    }),

    // Content & Culture Chain
    jdContentChain.invoke({
      job_description: jobDescription,
      company_summary: companySummary,
    }),
  ]);

  const jdResult = { ...roleResult, ...contentResult };
  const normalizedJdResult = doNormalizeJd(jdResult);
  return {
    jdResult,
    normalizedJdResult,
  };
};

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  if (isNaN(id)) return new Response(null, { status: 404 });

  try {
    const req = await request.json();
    const supabase = await createClient();
    const experimentsTable = process.env
      .NEXT_PUBLIC_EXPERIMENTS_TABLE as "experiments";

    const { data: experiment } = await supabase
      .from(experimentsTable)
      .select()
      .eq("id", id)
      .single();

    if (!experiment) {
      return new Response(null, { status: 404 });
    }

    let updatedExperiment, error;

    if (req.cv_result && req.cv_result.status === "normalizing") {
      if (!experiment.cv || experiment.cv.trim().length == 0) {
        return new Response("experiment has no CV", { status: 400 });
      }

      const { cvResult, normalizedCvResult } = await normalizeCv(experiment.cv);

      ({ data: updatedExperiment, error } = await supabase
        .from(experimentsTable)
        .update({
          cv_result: { result: cvResult, status: "normalized" },
          role_cv_input: normalizedCvResult.roleText,
          skills_cv_input: normalizedCvResult.skillsText,
          tasks_cv_input: normalizedCvResult.tasksText,
          domain_cv_input: normalizedCvResult.domainText,
          culture_cv_input: normalizedCvResult.cultureText,
          seniority_cv_input: normalizedCvResult.seniorityText,
        })
        .eq("id", id)
        .select()
        .single());
    } else if (
      req.job_description_result &&
      req.job_description_result.status === "normalizing"
    ) {
      if (
        !experiment.job_description ||
        experiment.job_description.trim().length == 0
      ) {
        return new Response("experiment has job description", { status: 400 });
      }
      if (
        !experiment.company_summary ||
        experiment.company_summary.trim().length == 0
      ) {
        return new Response("experiment has company summary", { status: 400 });
      }

      const { jdResult, normalizedJdResult } = await normalizeJd(
        experiment.job_description,
        experiment.company_summary,
      );

      ({ data: updatedExperiment, error } = await supabase
        .from(experimentsTable)
        .update({
          job_description_result: { result: jdResult, status: "normalized" },
          role_jd_input: normalizedJdResult.roleText,
          skills_jd_input: normalizedJdResult.skillsText,
          tasks_jd_input: normalizedJdResult.tasksText,
          domain_jd_input: normalizedJdResult.domainText,
          culture_jd_input: normalizedJdResult.cultureText,
          seniority_jd_input: normalizedJdResult.seniorityText,
        })
        .eq("id", id)
        .select()
        .single());
    } else {
      const ALLOWED_KEYS = [
        "role_result",
        "skills_result",
        "tasks_result",
        "domain_result",
        "culture_result",
        "seniority_result",
      ];
      let prefix: DimensionPrefix | undefined;
      for (const key of ALLOWED_KEYS) {
        if (req[key] && req[key].status === "matching") {
          prefix = key.substring(0, key.indexOf("_")) as DimensionPrefix;
        }
      }
      if (prefix) {
        const system_prompt = experiment[`${prefix}_system_prompt`]?.trim();
        if (!system_prompt)
          return new Response(`experiment has no system_prompt for ${prefix}`, {
            status: 400,
          });
        const user_prompt = experiment[`${prefix}_user_prompt`]?.trim();
        if (!user_prompt)
          return new Response(`experiment has no user_prompt for ${prefix}`, {
            status: 400,
          });
        const cv_input = experiment[`${prefix}_cv_input`]?.trim();
        if (!cv_input)
          return new Response(`experiment has no cv_input for ${prefix}`, {
            status: 400,
          });
        const jd_input = experiment[`${prefix}_jd_input`]?.trim();
        if (!jd_input)
          return new Response(`experiment has no jd_input for ${prefix}`, {
            status: 400,
          });

        const prompt = ChatPromptTemplate.fromMessages([
          ["system", system_prompt],
          ["human", user_prompt],
        ]);
        const promptInput: Record<string, string> = {};
        promptInput[`cv_${prefix}_text`] = cv_input;
        promptInput[`jd_${prefix}_text`] = jd_input;

        const result = await prompt
          .pipe(gpt4o.withStructuredOutput(DimensionFitSchema))
          .invoke(promptInput);
        // const result = {
        //   score: Math.floor(Math.random() * 100 + 1) / 100,
        //   confidence: Math.floor(Math.random() * 100 + 1) / 100,
        // };

        const updateValues: Record<string, object> = {};
        updateValues[`${prefix}_result`] = {
          result,
          status: "matched",
        };
        ({ data: updatedExperiment, error } = await supabase
          .from(experimentsTable)
          .update(updateValues)
          .eq("id", id)
          .select()
          .single());
      }
    }

    if (error) {
      console.error("error while updating experiment", error);
      return new Response(null, { status: 500 });
    }

    return new Response(JSON.stringify(updatedExperiment), { status: 200 });
  } catch (reason) {
    console.error("normalization error", reason);
    const message =
      reason instanceof Error ? reason.message : "Unexpected error";

    return new Response(message, { status: 500 });
  }
}
