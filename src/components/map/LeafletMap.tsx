"use client";

import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useEffect, useRef } from "react";
import type { Map as LeafletMapType } from "leaflet";

type Props = {
  showZones: boolean;
  zones: GeoJSON.FeatureCollection | null;
};

export default function LeafletMap({ showZones, zones }: Props) {
  const mapRef = useRef<LeafletMapType | null>(null);

  // 🔴 LIMPIEZA MANUAL (CLAVE)
  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove(); // 👈 destruye el mapa
        mapRef.current = null;
      }
    };
  }, []);

  if (!zones) return null;

  return (
    <MapContainer
      center={[4.63, -74.08]}
      zoom={12}
      className="h-full w-full"
      whenCreated={(map) => {
        mapRef.current = map;
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {showZones && <GeoJSON data={zones} />}
    </MapContainer>
  );
}
