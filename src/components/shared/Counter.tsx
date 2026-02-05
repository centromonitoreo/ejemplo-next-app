"use client";

import { useState } from "react";

export default function Counter({
  initial = 0,
  onChange,
}: {
  initial?: number;
  onChange?: (value: number) => void;
}) {
  const [count, setCount] = useState(initial);

  const update = (next: number) => {
    setCount(next);
    onChange?.(next);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        className="rounded-lg border px-3 py-1"
        onClick={() => update(count - 1)}
        type="button"
      >
        -
      </button>
      <span className="min-w-10 text-center font-medium">{count}</span>
      <button
        className="rounded-lg border px-3 py-1"
        onClick={() => update(count + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}
