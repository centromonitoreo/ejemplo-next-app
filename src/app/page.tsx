"use client";

import { useEffect, useState } from "react";
import Card from "@/components/shared/Card";
import Counter from "@/components/shared/Counter";
import { useApp } from "@/context/AppContext";

export default function HomePage() {
  const ctx = useApp();
  
  const [childValue, setChildValue] = useState(0);
  const [mountedAt, setMountedAt] = useState<string>('');
  const [value, setValue] = useState<number>(0)
  // useEffect demo (equivalente “on mount”)
  useEffect(() => {
    // setMountedAt(new Date().toLocaleString());
    console.log('>>>!! ',mountedAt.length)
    console.log('-> ', ctx)
  }, [value]);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold" onClick={() => setValue((v) => v + 1)}>Home</h1>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Props + Hijo → Padre (callback)">
          <p className="mb-3 text-sm text-gray-600">
            Región global (useContext): <b>{ctx.region}</b>
          </p>

          <Counter initial={1} onChange={(v) => setChildValue(v)} />

          <p className="mt-3 text-sm">
            Valor recibido desde el hijo: <b>{childValue}</b>
          </p>
        </Card>

        <Card title="useEffect (mount) + state local">
          <p className="text-sm text-gray-600">
            Este timestamp se setea con useEffect al montar:
          </p>
          <p className="mt-2 rounded-xl bg-gray-100 p-3 font-mono text-sm">
            {mountedAt || "Cargando..."}
          </p>
        </Card>
      </div>
    </div>
  );
}
