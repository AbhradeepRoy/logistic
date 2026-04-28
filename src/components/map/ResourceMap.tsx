import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Shield, MapPin, Info, Layers, Crosshair } from 'lucide-react';
import { Resource, Request, ResourceType } from '../../types';
import { CHART_COLORS } from '../../constants';
import { cn } from '../../utils/cn';

// Fix for default marker icons in Leaflet + React
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface Props {
  resources: Resource[];
  requests: Request[];
  isEmergency?: boolean;
}

export default function ResourceMap({ resources, requests, isEmergency }: Props) {
  const [mapType, setMapType] = useState<'standard' | 'satellite' | 'dark'>('dark');
  const [filterType, setFilterType] = useState<ResourceType | 'All'>('All');

  const filteredResources = filterType === 'All' 
    ? resources 
    : resources.filter(r => r.type === filterType);

  const center: [number, number] = [40.7306, -73.9352]; // New York City

  return (
    <div className="h-full flex flex-col gap-10 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="header-serif text-7xl italic">Spatial.</h3>
          <p className="mono-label mt-4">Geo-Spatial Intelligence Grid // Layer Visualizer</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex border border-editorial-border p-1 bg-editorial-bg">
            {(['standard', 'satellite', 'dark'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setMapType(t)}
                className={cn(
                  "px-4 py-1.5 font-mono text-[9px] uppercase transition-all tracking-tighter",
                  mapType === t ? "bg-editorial-ink text-black" : "text-editorial-dim hover:text-editorial-ink"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="bg-editorial-bg border border-editorial-border px-4 py-2 font-mono text-[9px] uppercase text-editorial-ink outline-none focus:border-editorial-accent"
          >
            <option value="All">Spectrum: All</option>
            {Object.values(ResourceType).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="flex-1 relative border border-editorial-border">
        <MapContainer 
          center={center} 
          zoom={12} 
          className="h-full w-full z-10"
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url={
              mapType === 'dark' 
                ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' 
                : mapType === 'satellite'
                ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
                : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            }
          />
          
          {/* Resources */}
          {filteredResources.map((res) => (
            <React.Fragment key={res.id}>
              <Marker position={res.location}>
                <Popup className="custom-popup">
                   <div className="p-3 min-w-[200px]">
                      <div className="flex items-center gap-2 mb-4 border-b border-editorial-border pb-2">
                         <div className="w-2 h-2 bg-editorial-accent" />
                         <span className="font-serif italic text-lg">{res.name}</span>
                      </div>
                      <div className="space-y-2 font-mono text-[10px] tracking-widest text-editorial-dim">
                         <p>STATUS // <span className="text-editorial-ink">{res.status}</span></p>
                         <p>AVAILABLE // <span className="text-editorial-ink">{res.quantity} {res.unit}</span></p>
                      </div>
                      <button className="w-full mt-6 py-2 bg-editorial-ink text-black font-black text-[10px] uppercase tracking-widest">
                         Reallocate
                      </button>
                   </div>
                </Popup>
              </Marker>
              <Circle 
                center={res.location} 
                radius={800} 
                pathOptions={{ 
                  fillColor: '#FF3B30', 
                  color: '#FF3B30', 
                  fillOpacity: 0.1,
                  weight: 0.5
                }} 
              />
            </React.Fragment>
          ))}

          {/* Requests */}
          {requests.map((req) => (
            <Circle 
              key={req.id}
              center={req.location}
              radius={400}
              pathOptions={{
                fillColor: req.priority === 'Critical' ? '#FF3B30' : '#F2F2F2',
                color: req.priority === 'Critical' ? '#FF3B30' : '#F2F2F2',
                fillOpacity: 0.4,
                weight: 1
              }}
            >
              <Popup>
                <div className="p-2 font-mono text-[10px]">
                  <p className="text-editorial-accent mb-2">SIGNAL_DETECTED</p>
                  <p className="text-black font-black">{req.priority}</p>
                </div>
              </Popup>
            </Circle>
          ))}
          
          <MapControls />
        </MapContainer>

        {/* Legend Overlay */}
        <div className="absolute bottom-10 left-10 z-20 font-mono">
          <div className="bg-editorial-bg border border-editorial-border p-6 shadow-none">
             <h4 className="mono-label mb-4 opacity-50">Signal Index</h4>
             <div className="space-y-3">
               {Object.values(ResourceType).map(type => (
                 <div key={type} className="flex items-center gap-3">
                   <div className="w-2 h-2" style={{ backgroundColor: CHART_COLORS[type] }} />
                   <span className="font-mono text-[9px] uppercase text-editorial-dim">{type}</span>
                 </div>
               ))}
               <div className="h-[1px] bg-editorial-border my-2" />
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-editorial-accent animate-pulse" />
                 <span className="font-mono text-[9px] uppercase text-editorial-dim">Crises Node</span>
               </div>
             </div>
          </div>
        </div>

        <div className="absolute top-8 right-8 z-20 pointer-events-auto">
          <button className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-3 rounded-2xl shadow-xl hover:bg-zinc-800 transition-all text-zinc-300">
             <Layers className="w-5 h-5" />
          </button>
        </div>

        {isEmergency && (
          <div className="absolute top-0 left-0 w-full p-4 z-20 pointer-events-none flex justify-center">
            <div className="bg-red-600/90 text-white px-6 py-2 rounded-full font-black text-xs tracking-[0.2em] shadow-2xl animate-pulse flex items-center gap-3">
              <Shield className="w-4 h-4 fill-white" />
              CRITICAL EMERGENCY PROTOCOLS ACTIVE
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MapControls() {
  const map = useMap();
  
  return (
    <div className="leaflet-top leaflet-right z-[11] p-4 pointer-events-none">
       <div className="flex flex-col gap-1 pointer-events-auto mt-16 font-mono">
          <button 
            onClick={() => map.zoomIn()}
            className="w-10 h-10 bg-editorial-bg border border-editorial-border flex items-center justify-center text-editorial-ink hover:bg-editorial-accent hover:text-black transition-all"
          >
            +
          </button>
          <button 
            onClick={() => map.zoomOut()}
            className="w-10 h-10 bg-editorial-bg border border-editorial-border flex items-center justify-center text-editorial-ink hover:bg-editorial-accent hover:text-black transition-all"
          >
            -
          </button>
       </div>
    </div>
  );
}
