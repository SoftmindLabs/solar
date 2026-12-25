"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export type MapPlace = { name: string; lat: number; lng: number };

/** Marker: a white disc carrying the CGE mark. Built as an HTML string because
 *  Leaflet's divIcon takes markup, not JSX. */
const pinHtml =
  '<span style="display:flex;align-items:center;justify-content:center;overflow:hidden;' +
  'width:28px;height:28px;border-radius:9999px;background:#fff;' +
  'box-shadow:0 1px 4px rgba(15,14,37,0.3)">' +
  // Sizes must be inline CSS, not width/height attributes: Tailwind's preflight
  // sets `img { height: auto }`, which outranks the attribute, and Leaflet adds
  // `max-width: none !important` — together they let the logo render full size.
  '<img src="/logo.png" alt="" style="display:block;width:17px;height:17px;' +
  'min-width:17px;object-fit:contain" />' +
  "</span>";

/**
 * Home section 04 / Storage section 03 — the coverage map.
 * Leaflet over OpenStreetMap's own raster tiles. Markers are static: no popups,
 * no hover state, not focusable — the cards below carry names and directions.
 *
 * NOTE: tile.openstreetmap.org is covered by the OSM Tile Usage Policy, which is
 * meant for low-volume use. Move to a hosted provider before heavy traffic.
 *
 * Mounted via next/dynamic with ssr:false; Leaflet touches `window` on init.
 */
export default function LocationMap({ places }: { places: readonly MapPlace[] }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !host.current) return;

      const pts = places.map((p) => [p.lat, p.lng] as [number, number]);

      map = L.map(host.current, {
        zoomControl: true,
        // Leave page scrolling alone; the +/- controls still zoom.
        scrollWheelZoom: false,
        attributionControl: true,
      });
      map.zoomControl.setPosition("bottomright");

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const icon = L.divIcon({
        className: "",
        html: pinHtml,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      for (const p of places) {
        L.marker([p.lat, p.lng], {
          icon,
          interactive: false,
          keyboard: false,
          alt: p.name,
        }).addTo(map);
      }

      if (pts.length === 1) map.setView(pts[0], 12);
      else if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { padding: [56, 56] });
      else map.setView([7.95, -1.03], 6.4); // Ghana, if every location is filtered out
    })();

    return () => {
      cancelled = true;
      map?.remove();
      map = null;
    };
  // `places` is memoised by the parent, so this runs only when the list really changes.
  }, [places]);

  return <div ref={host} className="h-full w-full" aria-label="Map of CGE Solar service hubs" role="img" />;
}
