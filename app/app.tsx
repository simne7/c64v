"use client";

import { DimensionCard } from "@/app/components/DimensionCard";
import { DimensionWeight } from "@/app/components/DimensionWeight";
import { EditableInput } from "@/app/components/EditableInput";
import { createClient } from "@/app/utils/supabase/client";
import { DimensionPrefix, Experiment } from "@/app/utils/supabase/types";
import {
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  FileText,
  Loader2,
  Play,
  Sliders,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type DimensionWeights = Record<DimensionPrefix, number>;

const DEFAULT_DIMENSION_WEIGHTS: DimensionWeights = {
  role: 0.2,
  seniority: 0.15,
  skills: 0.25,
  tasks: 0.2,
  domain: 0.1,
  culture: 0.1,
};

export default function App() {
  const supabase = createClient();
  const [isNormalizingCv, setIsNormalizingCv] = useState(false);
  const [showCvResult, setShowCvResult] = useState(true);
  const [isNormalizingJob, setIsNormalizingJob] = useState(false);
  const [showJobResult, setShowJobResult] = useState(true);
  const [experiment, setExperiment] = useState<Experiment | null>(null);
  const [weights, setWeights] = useState<DimensionWeights>(
    DEFAULT_DIMENSION_WEIGHTS,
  );
  const [score, setScore] = useState(0);

  const DIMENSION_PREFIXES: DimensionPrefix[] = [
    "role",
    "skills",
    "tasks",
    "domain",
    "culture",
    "seniority",
  ];

  const experimentsTable = process.env
    .NEXT_PUBLIC_EXPERIMENTS_TABLE as "experiments";

  const fetchExperiment = useCallback(async () => {
    try {
      const { data: fetchedExperiment, error } = await supabase
        .from(experimentsTable)
        .select()
        .eq("id", 1)
        .single();

      if (!fetchedExperiment) {
        alert("Error loading experiment!");
        console.error("error while loading experiment", error);
        return;
      }

      setExperiment(fetchedExperiment);
    } catch (error) {
      console.error(error);
      alert("Error loading user data!");
    } finally {
      // setLoading(false)
    }
  }, [supabase, experimentsTable]);

  useEffect(() => {
    fetchExperiment();
  }, [fetchExperiment]);

  const handleNormalizeCv = async () => {
    setIsNormalizingCv(true);
    const url = "/api/experiments/1";
    try {
      const response = await fetch(url, {
        method: "PATCH",
        body: JSON.stringify({
          cv_result: {
            status: "normalizing",
          },
        }),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const experiment = await response.json();
      setExperiment(experiment);

      setShowCvResult(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsNormalizingCv(false);
    }
  };

  const handleNormalizeJob = async () => {
    setIsNormalizingJob(true);
    const url = "/api/experiments/1";
    try {
      const response = await fetch(url, {
        method: "PATCH",
        body: JSON.stringify({
          job_description_result: {
            status: "normalizing",
          },
        }),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const experiment = await response.json();
      setExperiment(experiment);

      setShowJobResult(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsNormalizingJob(false);
    }
  };

  useEffect(() => {
    const calculateScore = (weights: DimensionWeights) => {
      const overall_score =
        (experiment?.role_result?.result.score || 0) * weights.role +
        (experiment?.skills_result?.result.score || 0) * weights.skills +
        (experiment?.tasks_result?.result.score || 0) * weights.tasks +
        (experiment?.culture_result?.result.score || 0) * weights.culture +
        (experiment?.domain_result?.result.score || 0) * weights.domain +
        (experiment?.seniority_result?.result.score || 0) * weights.seniority;

      return overall_score;
    };

    const score = calculateScore(weights);
    setScore(score);
  }, [weights, experiment, setScore]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-900">
            C64V - CV Normalization & Matching Playground
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Analyze and normalize CVs against job requirements
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Input Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* CV Input Section */}
          <section className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-medium text-gray-900">
                  CV Normalization
                </h2>
              </div>
              <button
                onClick={handleNormalizeCv}
                disabled={isNormalizingCv}
                className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isNormalizingCv ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Normalizing...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Normalize
                  </>
                )}
              </button>
            </div>
            {experiment && experiment.cv && (
              <EditableInput
                label="CV Input"
                icon={<FileText className="w-4 h-4 text-gray-600" />}
                placeholder="Paste your CV text here..."
                rows={10}
                colorScheme="blue"
                defaultValue={experiment.cv}
                onSave={async (cv) => {
                  await supabase
                    .from(experimentsTable)
                    .update({ cv })
                    .eq("id", experiment.id);
                }}
              />
            )}

            {experiment && experiment.cv_result && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Normalization Result
                  </label>
                  <button
                    onClick={() => setShowCvResult(!showCvResult)}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
                  >
                    {showCvResult ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {showCvResult && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                    <pre className="text-xs text-gray-800 font-mono whitespace-pre-wrap overflow-x-auto max-h-[300px]">
                      {JSON.stringify(experiment.cv_result, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Job Description & Company Summary */}
          <section className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-medium text-gray-900">
                  Job Normalization
                </h2>
              </div>
              <button
                onClick={handleNormalizeJob}
                disabled={isNormalizingJob}
                className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isNormalizingJob ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Normalizing...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Normalize
                  </>
                )}
              </button>
            </div>
            <div className="space-y-6">
              {experiment && (
                <>
                  <EditableInput
                    label="Job Description"
                    icon={<Briefcase className="w-4 h-4 text-gray-600" />}
                    placeholder="Paste the job description here..."
                    rows={5}
                    colorScheme="green"
                    defaultValue={experiment.job_description || ""}
                    onSave={async (job_description) => {
                      await supabase
                        .from(experimentsTable)
                        .update({ job_description })
                        .eq("id", experiment.id);
                    }}
                  />
                  <EditableInput
                    label="Company Summary"
                    icon={<Building2 className="w-4 h-4 text-gray-600" />}
                    placeholder="Paste company information here..."
                    rows={5}
                    colorScheme="green"
                    defaultValue={experiment.company_summary || ""}
                    onSave={async (company_summary) => {
                      await supabase
                        .from(experimentsTable)
                        .update({ company_summary })
                        .eq("id", experiment.id);
                    }}
                  />
                </>
              )}
            </div>

            {experiment && experiment.job_description_result && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Normalization Result
                  </label>
                  <button
                    onClick={() => setShowJobResult(!showJobResult)}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
                  >
                    {showJobResult ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {showJobResult && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                    <pre className="text-xs text-gray-800 font-mono whitespace-pre-wrap overflow-x-auto max-h-[300px]">
                      {JSON.stringify(
                        experiment.job_description_result,
                        null,
                        2,
                      )}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Dimensions Section */}
        <section className="mb-8">
          <div className="mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-2">
              Matching Dimensions
            </h2>
            <p className="text-sm text-gray-500">
              Edit system and user prompts for each dimension to customize the
              matching criteria
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {experiment &&
              DIMENSION_PREFIXES.map((prefix) => (
                <DimensionCard
                  key={prefix}
                  dimension={prefix}
                  experiment={experiment}
                  onUpdate={(_e) => setExperiment}
                />
              ))}
          </div>
        </section>

        {/* Dimension Weights Section */}
        <section className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Sliders className="w-5 h-5 text-gray-600" />
            <div>
              <h2 className="text-lg font-medium text-gray-900">
                Dimension Weights
              </h2>
              <p className="text-sm text-gray-500">
                Adjust the importance of each dimension for the final aggregated
                score
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {Object.entries(weights).map(([dimension, weight], idx) => {
              return (
                <DimensionWeight
                  key={idx}
                  title={dimension}
                  weight={weight}
                  onUpdate={(weight) => {
                    const newWeights: DimensionWeights = {
                      ...weights,
                    };
                    newWeights[dimension as DimensionPrefix] = weight;
                    setWeights(newWeights);
                  }}
                />
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 text-center text-2xl">
            Score: {(score * 100).toFixed(0)}%
          </div>
        </section>
      </main>
    </div>
  );
}
