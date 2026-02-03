import { EditableInput } from "@/app/components/EditableInput";
import { createClient } from "@/app/utils/supabase/client";
import { DimensionPrefix, Experiment, Json } from "@/app/utils/supabase/types";
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cog,
  FileText,
  Loader2,
  Play,
  User,
} from "lucide-react";
import { useState } from "react";

interface DimensionCardProps {
  dimension: DimensionPrefix;
  experiment: Experiment;
  onUpdate: (e: Experiment) => void;
}

export function DimensionCard({
  dimension,
  experiment,
  onUpdate,
}: DimensionCardProps) {
  const defaultSystemPrompt = experiment[`${dimension}_system_prompt`];
  const defaultUserPrompt = experiment[`${dimension}_user_prompt`];
  const defaultCvData = experiment[`${dimension}_cv_input`];
  const defaultJobData = experiment[`${dimension}_jd_input`];
  const defaultResult = experiment[`${dimension}_result`]?.result;
  const title = dimension;

  const [systemPrompt, setSystemPrompt] = useState(defaultSystemPrompt);
  const [userPrompt, setUserPrompt] = useState(defaultUserPrompt);
  const [cvData, setCvData] = useState(defaultCvData);
  const [jobData, setJobData] = useState(defaultJobData);
  const [result, setResult] = useState<Json>(defaultResult);

  const [isExecuting, setIsExecuting] = useState(false);
  const [showResult, setShowResult] = useState(true);

  const supabase = createClient();
  const experimentsTable = process.env
    .NEXT_PUBLIC_EXPERIMENTS_TABLE as "experiments";

  const updateData = async (key: string, data: Json) => {
    const json: Json = {};
    json[key] = data;
    await supabase.from(experimentsTable).update(json).eq("id", experiment.id);
  };

  const handleExecute = async () => {
    setIsExecuting(true);

    const url = "/api/experiments/1";
    try {
      const body: Record<string, object> = {};
      body[`${title.toLowerCase()}_result`] = {
        status: "matching",
      };
      const response = await fetch(url, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const experiment = await response.json();
      const newResult = experiment[`${title.toLowerCase()}_result`].result;
      setResult(newResult);
      setShowResult(true);
      onUpdate(experiment);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSaveSystem = async (systemPrompt: string) => {
    await updateData(`${title.toLowerCase()}_system_prompt`, systemPrompt);
    setSystemPrompt(systemPrompt);
  };

  const handleSaveUser = async (userPrompt: string) => {
    await updateData(`${title.toLowerCase()}_user_prompt`, userPrompt);
    setUserPrompt(userPrompt);
  };

  const handleSaveCv = async (cvInput: string) => {
    await updateData(`${title.toLowerCase()}_cv_input`, cvInput);
    setCvData(cvInput);
  };

  const handleSaveJob = async (jdInput: string) => {
    await updateData(`${title.toLowerCase()}_jd_input`, jdInput);
    setJobData(jdInput);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <h3 className="text-base font-medium text-gray-900">{title}</h3>
        <button
          onClick={handleExecute}
          disabled={isExecuting}
          className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExecuting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              Execute
            </>
          )}
        </button>
      </div>

      {/* System Prompt Section */}
      <EditableInput
        label="System Prompt"
        icon={<Cog className="w-4 h-4 text-gray-600" />}
        placeholder="Paste the system prompt here..."
        rows={10}
        colorScheme="purple"
        defaultValue={systemPrompt || ""}
        onSave={handleSaveSystem}
      />

      <div className="my-5"></div>

      {/* User Prompt Section */}
      <EditableInput
        label="User Prompt"
        icon={<User className="w-4 h-4 text-gray-600" />}
        placeholder="Paste the user prompt here..."
        rows={10}
        hint={`Ensure to include the '{jd_${title.toLowerCase()}_text}' and '{cv_${title.toLowerCase()}_text}' placeholders`}
        validator={(txt) => {
          if (!txt.match(new RegExp(`{cv_${title.toLowerCase()}_text}`))) {
            return confirm(
              `CV placeholder '{cv_${title.toLowerCase()}_text}' not found. Continue anyway?`,
            );
          }
          if (!txt.match(new RegExp(`{jd_${title.toLowerCase()}_text}`))) {
            return confirm(
              `JD placeholder '{jd_${title.toLowerCase()}_text}' not found. Continue anyway?`,
            );
          }
          return true;
        }}
        colorScheme="blue"
        defaultValue={userPrompt || ""}
        onSave={handleSaveUser}
      />

      {/* Divider */}
      <div className="border-t border-gray-200 my-5"></div>

      {/* Normalized CV Data Section */}
      <EditableInput
        label="Normalized from CV"
        icon={<FileText className="w-4 h-4 text-gray-600" />}
        placeholder="Paste the normalized input here..."
        rows={10}
        colorScheme="blue"
        defaultValue={cvData || ""}
        onSave={handleSaveCv}
      />

      <div className="my-5"></div>

      {/* Normalized Job Description Data Section */}
      <EditableInput
        label="Normalized from JD"
        icon={<Briefcase className="w-4 h-4 text-gray-600" />}
        placeholder="Paste the normalized input here..."
        rows={10}
        colorScheme="green"
        defaultValue={jobData || ""}
        onSave={handleSaveJob}
      />

      {/* Result Section */}
      {result && (
        <>
          <div className="border-t border-gray-200 my-5"></div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Execution Result
              </label>
              <button
                onClick={() => setShowResult(!showResult)}
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors"
              >
                {showResult ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            {showResult && (
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                <pre className="text-xs text-gray-800 font-mono whitespace-pre-wrap overflow-x-auto max-h-[300px]">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
