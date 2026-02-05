"use client";

import { useState } from "react";
import Card from "@/components/shared/Card";
import LayerToggle from "@/components/map/LayerToggle";
import MapView from "@/components/map/MapView";
import { useApp } from "@/context/AppContext";

export default function MapPage() {
  const { region } = useApp();
  const [showZones, setShowZones] = useState(true);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Map</h1>

      <Card title="React-Leaflet + Estado reactivo">
        <p className="mb-3 text-sm text-gray-600">
          Región global (useContext): <b>{region}</b>
        </p>

        <div className="mb-4">
          <LayerToggle showZones={showZones} onShowZones={setShowZones} />
        </div>

        <MapView showZones={showZones} />
      </Card>
    </div>
  );
}
