import { useEffect, useRef } from 'react';
import L from 'leaflet';
// Imported here rather than globally so Leaflet's stylesheet ships with the
// portal chunk instead of the CSS every marketing visitor downloads.
import 'leaflet/dist/leaflet.css';
import '../../styles/leaflet-overrides.css';

export default function MiniMap({ lat, lng, height = 150, interactive = false }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!lat || !lng || !mapRef.current) return;

    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    const map = L.map(mapRef.current, {
      center: [lat, lng],
      zoom: 13,
      zoomControl: interactive,
      dragging: interactive,
      scrollWheelZoom: false,
      attributionControl: false,
      fadeAnimation: false,
    });

    // Dark tiles to match the site's aesthetic
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    const icon = L.divIcon({
      className: '',
      html: '<div style="width:10px;height:10px;border-radius:50%;background:#ffffff;border:1px solid rgba(255,255,255,0.4);box-shadow:0 0 12px rgba(255,255,255,0.5)"></div>',
      iconSize: [10, 10],
    });

    L.marker([lat, lng], { icon }).addTo(map);
    mapInstance.current = map;

    // The container can be mis-measured at init (cards mount/animate), which makes
    // Leaflet request tiles for the wrong area and leaves part of the map blank.
    // A couple of plain invalidateSize() calls once layout settles fixes it —
    // crucially WITHOUT setView, which would cancel in-flight tile requests.
    const refresh = () => mapInstance.current && mapInstance.current.invalidateSize(false);
    const t1 = setTimeout(refresh, 150);
    const t2 = setTimeout(refresh, 700);

    const resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(mapRef.current);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      resizeObserver.disconnect();
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [lat, lng, interactive]);

  if (!lat || !lng) {
    return (
      <div className="bg-white/[0.02] border-b border-white/[0.05] flex items-center justify-center text-white/25 text-[12px] font-extralight" style={{ height }}>
        Location unavailable
      </div>
    );
  }

  // - bg-[#0a0a0a]: keeps any not-yet-loaded tile area dark instead of flashing grey
  // - isolate: traps Leaflet's high internal z-indexes (tiles/markers/controls) in a
  //   local stacking context so they can't paint over the portal's menu overlay
  return <div ref={mapRef} className="overflow-hidden bg-[#0a0a0a] isolate" style={{ height }} />;
}
