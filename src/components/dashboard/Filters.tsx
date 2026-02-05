"use client";

export default function Filters({
  threshold,
  onThresholdChange,
}: {
  threshold: number;
  onThresholdChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="text-sm">
        Threshold:
        <input
          className="ml-2 w-24 rounded-lg border px-2 py-1"
          type="number"
          value={threshold}
          onChange={(e) => onThresholdChange(Number(e.target.value))}
        />
      </label>
      <span className="text-xs text-gray-500">
        Oculta puntos &lt; threshold
      </span>
    </div>
  );
}
