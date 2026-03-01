"use client";

import { useEffect, useRef } from "react";
import type { FeastLocation } from "@/types";

interface MapViewProps {
  locations: FeastLocation[];
  selected: FeastLocation | null;
  onSelect: (loc: FeastLocation) => void;
}

export default function MapView({ locations, selected, onSelect }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return;

    // Dynamically import Leaflet to avoid SSR issues
    import("leaflet").then((L) => {
      if (mapInstanceRef.current) return;

      const map = L.map(mapRef.current!, {
        center: [12.8797, 121.7740], // Philippines center
        zoom: 6,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 18,
      }).addTo(map);

      mapInstanceRef.current = map;

      // Custom icon
      const createIcon = (active: boolean) =>
        L.divIcon({
          className: "",
          html: `<div style="
            width: 36px; height: 36px;
            background: ${active ? "linear-gradient(135deg, #F5A623, #E8722A)" : "white"};
            border: 3px solid ${active ? "#F5A623" : "#E5E7EB"};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            display: flex; align-items: center; justify-content: center;
          "></div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
        });

      locations.forEach((loc) => {
        const marker = L.marker([loc.lat, loc.lng], {
          icon: createIcon(false),
        })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: sans-serif; min-width: 180px;">
              <strong style="font-size: 14px; color: #1A1A2E;">${loc.name}</strong>
              <p style="margin: 4px 0; font-size: 12px; color: #6B7280;">${loc.city}, ${loc.country}</p>
              <p style="margin: 4px 0; font-size: 12px; color: #1A1A2E;">${loc.schedule} · ${loc.time}</p>
              <p style="margin: 4px 0; font-size: 12px; color: #6B7280;">${loc.venue}</p>
            </div>
          `, { maxWidth: 240 })
          .on("click", () => onSelect(loc));

        markersRef.current.set(loc.id, marker);
      });

      return () => {
        map.remove();
        mapInstanceRef.current = null;
      };
    });
  }, []);

  // Update marker styles when selection changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    import("leaflet").then((L) => {
      markersRef.current.forEach((marker, id) => {
        const isActive = selected?.id === id;
        marker.setIcon(
          L.divIcon({
            className: "",
            html: `<div style="
              width: 36px; height: 36px;
              background: ${isActive ? "linear-gradient(135deg, #F5A623, #E8722A)" : "white"};
              border: 3px solid ${isActive ? "#F5A623" : "#E5E7EB"};
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              box-shadow: 0 4px 12px rgba(0,0,0,${isActive ? "0.4" : "0.2"});
            "></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 36],
          })
        );
      });

      if (selected && mapInstanceRef.current) {
        mapInstanceRef.current.flyTo([selected.lat, selected.lng], 12, {
          animate: true,
          duration: 1,
        });
        markersRef.current.get(selected.id)?.openPopup();
      }
    });
  }, [selected]);

  return <div ref={mapRef} className="w-full h-full" />;
}
