"use client";

export default function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2 hover:bg-gray-50"
      onClick={() => onChange(!value)}
      type="button"
    >
      <span className="text-sm">{label}</span>
      <span
        className={[
          "h-5 w-9 rounded-full p-1 transition",
          value ? "bg-gray-900" : "bg-gray-300",
        ].join(" ")}
      >
        <span
          className={[
            "block h-3 w-3 rounded-full bg-white transition",
            value ? "translate-x-4" : "translate-x-0",
          ].join(" ")}
        />
      </span>
    </button>
  );
}
