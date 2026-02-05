"use client";

import Toggle from "@/components/shared/Toggle";

export default function LayerToggle({
  showZones,
  onShowZones,
}: {
  showZones: boolean;
  onShowZones: (v: boolean) => void;
}) {
  return <Toggle label="Mostrar zonas (GeoJSON)" value={showZones} onChange={onShowZones} />;
}
