import React, { useState } from "react";
import '../layout/sider.css'
type SidebarProps = {
  onLocationChange: (lat: number, lon: number) => void;
};

type AoiOption = {
  label: string;
  lat: number;
  lon: number;
};

const AOI_OPTIONS: AoiOption[] = [
  { label: "Cologne – City Proper", lat: 50.9375, lon: 6.9603 },
  { label: "Inner City / Downtown", lat: 50.938, lon: 6.96 },
  { label: "Districts / Boroughs", lat: 50.95, lon: 6.95 },
  { label: "Neighborhoods / Quarters", lat: 50.93, lon: 6.97 },
  { label: "Metropolitan Area", lat: 50.9, lon: 6.9 },
  { label: "Suburbs / Periphery Towns", lat: 50.92, lon: 6.88 },
  { label: "Greater Region / Administrative Region", lat: 50.85, lon: 6.85 },
  { label: "Functional Use Zones", lat: 50.94, lon: 6.99 },
];

const Sidebar: React.FC<SidebarProps> = ({ onLocationChange }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [aoiOpen, setAoiOpen] = useState(false);

  const isActiveLabel = isFocused || query.length > 0;

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    try {
      setLoading(true);
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        q
      )}`;
      const res = await fetch(url, { headers: { "Accept-Language": "en" } });
      const data = await res.json();
      if (data.length > 0) {
        const { lat, lon } = data[0];
        onLocationChange(parseFloat(lat), parseFloat(lon));
      } else {
        alert("No location found");
      }
    } catch (err) {
      console.error(err);
      alert("Error searching location");
    } finally {
      setLoading(false);
    }
  };

  const handleAoiClick = (option: AoiOption) => {
    onLocationChange(option.lat, option.lon);
    setAoiOpen(false);
  };

  return (
    <aside className="h-full bg-[#fbf5ea]/95 backdrop-blur-sm border-r border-[#d8c9aa]">
      <div className="h-full flex flex-col">
        
        {/* Header */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3">
          <button className="rounded-full p-2 hover:bg-black/5 transition">
            <span className="inline-block rotate-180 text-lg text-[#8a5a2e]">➜</span>
          </button>
            <h1 className="text-[20px] font-semibold text-[#cc6c33]">
              Define Area of Interes
            </h1>
        </div>


        <div className="px-5 pb-5 flex-1 overflow-y-auto">
          
  

          <p className="mt-4 text-[15px] text-[#6b6353] font-semibold">Options:</p>

  
          <form
            onSubmit={handleSearchSubmit}
            className="group mt-3 rounded-2xl border border-[#d2c3a2] bg-[#f6ebdc] px-4 py-3
                       shadow-sm cursor-text transition-all duration-200
                       hover:shadow-md hover:-translate-y-[1px]
                       focus-within:border-[#cc6c33] focus-within:shadow-lg"
          >
            <div className="relative flex items-center">
              <span className="mr-2 text-[16px] transition-colors group-focus-within:text-[#cc6c33]">
                🔍
              </span>

              <label
                className={`pointer-events-none absolute left-7 top-1.5 origin-left text-[12px] text-[#7b7060]
                transition-all duration-150 ease-out
                ${isActiveLabel ? "-translate-y-2 scale-90 text-[#cc6c33]" : "translate-y-2 scale-100"}`}
              >
                Search for a city, town...
              </label>

              <input
                className="search-box "
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[12px]">
              <span className="text-[#7b7060]">or draw area on map</span>

              <button
                type="submit"
                disabled={loading}
                className="search-btn"
              >
                {loading ? "..." : "Go"}
              </button>
            </div>
          </form>

  
          <div className="mt-5">
  
            <button
              type="button"
              onClick={() => setAoiOpen((o) => !o)}
              className="w-full flex items-center justify-between
                         rounded-2xl border border-[#d2c3a2]
                         bg-white px-5 py-4
                         text-[17px] font-semibold text-[#3f382e]
                         shadow-sm transition-all duration-200
                         hover:bg-[#f6f0e4] hover:shadow-md"
            >
              <span>AOI – Dropdown</span>
              <span
                className={`text-[14px] transition-transform duration-200 ${
                  aoiOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                ▼
              </span>
            </button>

        
            {aoiOpen && (
              <div
                className="mt-2 rounded-2xl border border-[#d2c3a2]
                           bg-white shadow-xl
                           max-h-64 overflow-y-auto py-1"
              >
                {AOI_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleAoiClick(opt)}
                    className="w-full text-left px-5 py-3
                               text-[15px] text-[#3f382e] font-medium
                               hover:bg-[#f6ebdc]
                               transition-all duration-150
                               flex items-start gap-3"
                  >
                    <span className="text-[12px] pt-[2px]">➤</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

    
          <button
            type="button"
            className="mt-5 w-full rounded-xl bg-[#f1e1cc] border border-[#d2c3a2]
                       px-4 py-3 text-left text-[16px] font-semibold text-[#4b4438]
                       hover:bg-[#ead2b3] transition"
          >
            Uploading a shape file
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
