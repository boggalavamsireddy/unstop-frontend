import React, { useState } from "react";
import AoiMap from "./components/map/AoiMap";
import Sidebar from "./components/layout/Sidebar";


const App: React.FC = () => {
  
  const [center, setCenter] = useState<[number, number]>([50.9375, 6.9603]);

  
  const handleLocationChange = (lat: number, lon: number) => {
    setCenter([lat, lon]);
  };

  return (
    <div className="h-screen w-screen flex">
    
      <div className="w-[320px] h-full">
        <Sidebar onLocationChange={handleLocationChange} />
      </div>

    
      <div className="flex-1 h-full">
        <AoiMap center={center} />
      </div>
    </div>
  );
};

export default App;
