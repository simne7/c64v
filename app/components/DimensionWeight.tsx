interface DimensionWeightProps {
  title: string;
  weight: number;
  onUpdate?: (weight: number) => void;
}

export function DimensionWeight({
  title,
  weight,
  onUpdate,
}: DimensionWeightProps) {
  const updateWeight = (w: number) => {
    onUpdate?.(w);
  };

  return (
    <div className="flex items-center gap-4">
      <label className="flex-1 text-sm font-medium text-gray-700">
        {title}
      </label>
      <div className="flex items-center gap-3 flex-1">
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={weight}
          onChange={(e) => updateWeight(parseFloat(e.target.value))}
          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <input
          type="number"
          min="0"
          max="1"
          step="0.1"
          value={weight}
          onChange={(e) => updateWeight(parseFloat(e.target.value))}
          className="w-16 px-2 py-1 text-sm text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div className="w-12 text-right">
        <span className="text-sm font-medium text-gray-900">
          {(weight * 100).toFixed(0)}%
        </span>
      </div>
    </div>
  );
}
