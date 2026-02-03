import { Check, Edit3, X } from "lucide-react";
import { useEffect, useState } from "react";

interface EditableInputProps {
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  defaultValue?: string;
  rows?: number;
  hint?: string;
  colorScheme?: "blue" | "green" | "purple";
  onSave?: (data: string) => void;
  validator?: (data: string) => boolean;
}

export function EditableInput({
  label,
  icon,
  placeholder,
  defaultValue = "",
  rows = 6,
  colorScheme = "blue",
  onSave,
  hint,
  validator,
}: EditableInputProps) {
  const [value, setValue] = useState(defaultValue);
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
    setTempValue(defaultValue);
  }, [defaultValue]);

  const handleSave = () => {
    // if validator is set and validation is negative return early
    if (validator && !validator(tempValue)) return;
    setValue(tempValue);
    setIsEditing(false);
    onSave?.(tempValue);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  const colors = {
    blue: {
      ring: "focus:ring-blue-500",
      border: "border-blue-300",
      bg: "bg-blue-50",
      borderColor: "border-blue-200",
      button: "bg-blue-600 hover:bg-blue-700",
      text: "text-blue-600",
    },
    green: {
      ring: "focus:ring-green-500",
      border: "border-green-300",
      bg: "bg-green-50",
      borderColor: "border-green-200",
      button: "bg-green-600 hover:bg-green-700",
      text: "text-green-600",
    },
    purple: {
      ring: "focus:ring-purple-500",
      border: "border-purple-300",
      bg: "bg-purple-50",
      borderColor: "border-purple-200",
      button: "bg-purple-600 hover:bg-purple-700",
      text: "text-purple-600",
    },
  };

  const scheme = colors[colorScheme];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon}
          <label className={`text-xs font-medium uppercase tracking-wide`}>
            {label}
          </label>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isEditing ? (
        <div>
          <textarea
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            placeholder={placeholder}
            className={`w-full p-4 border ${scheme.border} rounded-lg resize-none focus:outline-none focus:ring-2 ${scheme.ring} focus:border-transparent text-sm`}
            rows={rows}
            autoFocus
          />
          {hint && <span className="text-xs text-gray-700">{hint}</span>}
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleSave}
              className={`px-3 py-1.5 ${scheme.button} text-white text-sm rounded transition-colors flex items-center gap-1.5`}
            >
              <Check className="w-3.5 h-3.5" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1.5 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors flex items-center gap-1.5"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`${scheme.bg} border ${scheme.borderColor} rounded-lg p-4 min-h-[120px]`}
        >
          <p className="text-sm text-gray-700 whitespace-pre-wrap max-h-[200px] overflow-y-scroll">
            {value || (
              <span className="text-gray-400 italic">{placeholder}</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
