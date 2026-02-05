"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { SalePoint } from "@/lib/types";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function SalesChart({ data }: { data: SalePoint[] }) {
  const labels = data.map((d) => d.month);
  const values = data.map((d) => d.value)
console.log('-->', data,labels)
  return (
    <Line
      data={{
        labels,
        datasets: [
          {
            label: "Sales",
            data: values,
          },
        ],
      }}
      options={{
        responsive: true,
        plugins: { legend: { display: true } },
      }}
    />
  );
}
