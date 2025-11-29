import React, { useEffect, useState } from "react";
import { MapContainer, useMap, WMSTileLayer } from "react-leaflet";

type AoiMapProps = {
  center: [number, number];
};

const MapViewUpdater: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

const AoiMap: React.FC<AoiMapProps> = ({ center }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full">

      {!loaded && (
        <div className="absolute inset-0 z-[500] flex items-center justify-center bg-black/25 backdrop-blur-sm">
          <div className="px-4 py-2 rounded-full bg-[#262014]/85 text-xs text-[#f5f2e9] animate-pulse">
            Loading satellite imagery…
          </div>
        </div>
      )}

      <MapContainer
        center={center}
        zoom={12}
        className="h-full w-full"
        attributionControl={false}
      >
        <MapViewUpdater center={center} />

        <WMSTileLayer
          url="https://www.wms.nrw.de/geobasis/wms_nw_dop?"
          params={{
            layers: "nw_dop_rgb",
            format: "image/jpeg",
            transparent: false,
            version: "1.3.0",
          }}
          eventHandlers={{
            load: () => setLoaded(true),
          }}
        />

 
      </MapContainer>


      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[600]">
        <button className="px-6 py-2 rounded-full bg-[#262014]/85 text-xs text-[#f5f2e9]
                           shadow-lg backdrop-blur-sm transition
                           hover:scale-[1.03] hover:bg-[#33281a]">
          Scope definition finished · Continue to object detection workflow
        </button>
      </div>
    </div>
  );
};

export default AoiMap;
