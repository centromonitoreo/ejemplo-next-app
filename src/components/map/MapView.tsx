"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LeafletMap = dynamic(
  () => import("./LeafletMap"),
  { ssr: false }
);

export default function MapView({ showZones }: { showZones: boolean }) {
  const [zones, setZones] =
    useState<GeoJSON.FeatureCollection | null>(null);

  useEffect(() => {
    const res = fetch("/geo/zones.geojson")
      .then((res) => res.json())
      .then(setZones);
  }, []);

  return (
    <div className="h-[480px] overflow-hidden rounded-2xl ring-1 ring-gray-200">
      <LeafletMap showZones={showZones} zones={zones} />
    </div>
  );
}
