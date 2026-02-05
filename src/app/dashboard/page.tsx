"use client";

import { useMemo, useState } from "react";
import Card from "@/components/shared/Card";
import Filters from "@/components/dashboard/Filters";
import SalesChart from "@/components/dashboard/SalesChart";
import rawSales from "@/data/sales.json";
import type { SalePoint } from "@/lib/types";
import { useApp } from "@/context/AppContext";

export default function DashboardPage() {
  const { region } = useApp();

  const sales = rawSales as SalePoint[];
  const [threshold, setThreshold] = useState(0);
  const [counter, setCounter] = useState(0);
  const filtered = useMemo(
    () => sales.filter((p) => p.value >= threshold),
    [sales, threshold]
  );

    
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard {counter}</h1>

      <Card title="Filtros (hijo → padre) + Chart.js">
        <p className="mb-3 text-sm text-gray-600">
          Región global (useContext): <b>{region}</b>
        </p>

        <Filters threshold={threshold} onThresholdChange={setThreshold} />

        <div className="mt-5">
          <SalesChart data={filtered} />
        </div>
      </Card>
    </div>
  );
}
