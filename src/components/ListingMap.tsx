/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  MapPin, 
  Flame, 
  Eye, 
  Info, 
  Settings, 
  DollarSign, 
  TrendingUp, 
  Sliders, 
  Layers, 
  X,
  Compass
} from "lucide-react";
import { Property } from "../types";

// Dynamic City Map Boundary & Schematic Layout Configuration
interface CityMapConfig {
  name: string;
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
  // Custom styled vector element configurations for visual fidelity
  landmarks: { name: string; x: number; y: number; type: "water" | "park" | "road" | "hub" }[];
  rivers: { path: string; name: string }[];
  parks: { x: number; y: number; w: number; h: number; name: string }[];
  highways: { path: string; name: string }[];
  // Dynamic transactional heatmap zones
  hotspots: {
    name: string;
    lat: number;
    lng: number;
    volume: string; // e.g. "₹84.5 Cr"
    intensity: number; // 0 to 1
    recentSalesCount: number;
    trend: "up" | "stable" | "down";
  }[];
}

const CITY_MAP_DATA: Record<string, CityMapConfig> = {
  Mumbai: {
    name: "Mumbai",
    minLat: 18.98,
    maxLat: 19.12,
    minLng: 72.80,
    maxLng: 72.92,
    landmarks: [
      { name: "Bandra West Hub", x: 25, y: 35, type: "hub" },
      { name: "BKC Finance Core", x: 60, y: 48, type: "hub" },
      { name: "Worli Seafront", x: 20, y: 78, type: "hub" },
      { name: "Juhu Coast", x: 30, y: 15, type: "hub" },
    ],
    rivers: [
      // Bandra-Worli Sea Link & Mithi River
      { path: "M 20,70 Q 15,55 25,35 T 60,48", name: "Bandra-Worli Sea Link Corridor" },
      { path: "M 65,10 Q 75,30 60,48 T 50,65", name: "Mithi River Basin" }
    ],
    parks: [
      { x: 75, y: 15, w: 20, h: 25, name: "Sanjay Gandhi National Park Reserve (Edge)" }
    ],
    highways: [
      { path: "M 32,5 L 32,95", name: "Western Express Highway (WEH)" },
      { path: "M 55,25 L 55,95", name: "LBS Marg Arterial Route" }
    ],
    hotspots: [
      { name: "Bandra West", lat: 19.0596, lng: 72.8295, volume: "₹142.5 Cr", intensity: 0.95, recentSalesCount: 42, trend: "up" },
      { name: "BKC (Bandra Kurla Complex)", lat: 19.0674, lng: 72.8685, volume: "₹188.0 Cr", intensity: 1.0, recentSalesCount: 31, trend: "up" },
      { name: "Worli Sea Face", lat: 19.0130, lng: 72.8150, volume: "₹96.2 Cr", intensity: 0.82, recentSalesCount: 18, trend: "stable" },
      { name: "Andheri East Corridor", lat: 19.1155, lng: 72.8675, volume: "₹115.4 Cr", intensity: 0.75, recentSalesCount: 56, trend: "up" },
      { name: "Juhu Beachfront", lat: 19.1010, lng: 72.8250, volume: "₹78.1 Cr", intensity: 0.68, recentSalesCount: 14, trend: "stable" }
    ]
  },
  Delhi: {
    name: "Delhi",
    minLat: 28.48,
    maxLat: 28.62,
    minLng: 77.12,
    maxLng: 77.28,
    landmarks: [
      { name: "Connaught Place Circle", x: 50, y: 35, type: "hub" },
      { name: "Saket Business Hub", x: 55, y: 75, type: "hub" },
      { name: "Vasant Kunj Premium Belt", x: 25, y: 80, type: "hub" },
      { name: "Dwarka Hub", x: 10, y: 50, type: "hub" },
    ],
    rivers: [
      { path: "M 80,5 Q 85,45 82,75 T 92,95", name: "Yamuna River Channel" }
    ],
    parks: [
      { x: 42, y: 48, w: 12, h: 10, name: "Central Ridge Reserve Forest" },
      { x: 50, y: 82, w: 15, h: 8, name: "Sanjay Van Eco Park" }
    ],
    highways: [
      { path: "M 5,60 L 95,60", name: "Outer Ring Road Line" },
      { path: "M 52,5 L 52,95", name: "Sri Aurobindo Marg Corridor" }
    ],
    hotspots: [
      { name: "Saket Enclave", lat: 28.5244, lng: 77.2167, volume: "₹89.4 Cr", intensity: 0.78, recentSalesCount: 29, trend: "up" },
      { name: "Vasant Kunj Sector C", lat: 28.5385, lng: 77.1524, volume: "₹110.5 Cr", intensity: 0.85, recentSalesCount: 22, trend: "up" },
      { name: "Connaught Place Premium Block", lat: 28.6304, lng: 77.2177, volume: "₹165.0 Cr", intensity: 0.92, recentSalesCount: 15, trend: "stable" },
      { name: "Greater Kailash II", lat: 28.5320, lng: 77.2435, volume: "₹94.2 Cr", intensity: 0.80, recentSalesCount: 25, trend: "up" },
      { name: "Dwarka Sector 12", lat: 28.5920, lng: 77.1050, volume: "₹65.8 Cr", intensity: 0.60, recentSalesCount: 48, trend: "stable" }
    ]
  },
  Gurgaon: {
    name: "Gurgaon",
    minLat: 28.38,
    maxLat: 28.48,
    minLng: 77.02,
    maxLng: 77.14,
    landmarks: [
      { name: "DLF Cyber City Hub", x: 80, y: 15, type: "hub" },
      { name: "Golf Course Road Premium Line", x: 75, y: 55, type: "hub" },
      { name: "Sohna Road Growth Belt", x: 25, y: 70, type: "hub" },
      { name: "Sector 45 Core", x: 45, y: 40, type: "hub" },
    ],
    rivers: [
      { path: "M 10,25 Q 35,32 50,22 T 95,40", name: "Najafgarh Drain Canal Basin" }
    ],
    parks: [
      { x: 40, y: 45, w: 10, h: 10, name: "Tau Devi Lal Botanical Park" },
      { x: 78, y: 68, w: 15, h: 20, name: "DLF Golf & Country Club Range" }
    ],
    highways: [
      { path: "M 5,20 L 95,50", name: "National Highway 48 (NH-48)" },
      { path: "M 70,10 L 70,90", name: "Golf Course Extension Road Arterial" }
    ],
    hotspots: [
      { name: "DLF Phase 5 / Golf Course Rd", lat: 28.4231, lng: 77.0984, volume: "₹195.8 Cr", intensity: 1.0, recentSalesCount: 52, trend: "up" },
      { name: "Cyber City Corporate Block", lat: 28.4815, lng: 77.0875, volume: "₹172.4 Cr", intensity: 0.95, recentSalesCount: 19, trend: "stable" },
      { name: "Sector 45 & 46 Resi Belt", lat: 28.4410, lng: 77.0650, volume: "₹82.5 Cr", intensity: 0.72, recentSalesCount: 34, trend: "up" },
      { name: "Sohna Road Sector 48", lat: 28.4020, lng: 77.0390, volume: "₹76.1 Cr", intensity: 0.68, recentSalesCount: 41, trend: "stable" },
      { name: "DLF Phase 3 Growth zone", lat: 28.4890, lng: 77.1020, volume: "₹91.3 Cr", intensity: 0.79, recentSalesCount: 38, trend: "up" }
    ]
  },
  Pune: {
    name: "Pune",
    minLat: 18.48,
    maxLat: 18.58,
    minLng: 73.80,
    maxLng: 73.94,
    landmarks: [
      { name: "Koregaon Park lanes", x: 75, y: 35, type: "hub" },
      { name: "Kalyani Nagar Tech Zone", x: 80, y: 22, type: "hub" },
      { name: "Shivajinagar Station Hub", x: 40, y: 40, type: "hub" },
      { name: "Kothrud Resi Core", x: 15, y: 70, type: "hub" },
    ],
    rivers: [
      { path: "M 5,50 Q 30,35 48,42 T 95,30", name: "Mula-Mutha Riverbed" }
    ],
    parks: [
      { x: 35, y: 15, w: 12, h: 12, name: "Savitribai Phule Pune University Woods" },
      { x: 68, y: 42, w: 8, h: 6, name: "Bund Garden Forest Reserve" }
    ],
    highways: [
      { path: "M 48,5 L 48,95", name: "Old Pune-Mumbai Highway Route" },
      { path: "M 5,75 L 95,75", name: "Pune Solapur Ring Road Arterial" }
    ],
    hotspots: [
      { name: "Koregaon Park Lane 3-7", lat: 18.5362, lng: 73.8940, volume: "₹108.5 Cr", intensity: 0.88, recentSalesCount: 26, trend: "stable" },
      { name: "Kalyani Nagar IT Park Belt", lat: 18.5485, lng: 73.9055, volume: "₹94.2 Cr", intensity: 0.82, recentSalesCount: 30, trend: "up" },
      { name: "Kothrud Premium Colony", lat: 18.5042, lng: 73.8115, volume: "₹85.6 Cr", intensity: 0.76, recentSalesCount: 45, trend: "up" },
      { name: "Baner Highway Corridor", lat: 18.5590, lng: 73.8040, volume: "₹112.4 Cr", intensity: 0.84, recentSalesCount: 51, trend: "up" },
      { name: "Viman Nagar Core", lat: 18.5670, lng: 73.9140, volume: "₹72.0 Cr", intensity: 0.65, recentSalesCount: 39, trend: "stable" }
    ]
  },
  Bangalore: {
    name: "Bangalore",
    minLat: 12.90,
    maxLat: 13.04,
    minLng: 77.60,
    maxLng: 77.78,
    landmarks: [
      { name: "Whitefield IT Hub", x: 85, y: 50, type: "hub" },
      { name: "Indiranagar Cafe Belt", x: 45, y: 45, type: "hub" },
      { name: "Koramangala Startup Hub", x: 35, y: 75, type: "hub" },
      { name: "Outer Ring Road Tech Lane", x: 65, y: 70, type: "hub" },
    ],
    rivers: [
      // Major canals / Vrishabhavathi corridor
      { path: "M 5,90 Q 25,60 45,55 T 95,65", name: "Bellandur-Varthur Aquifer Chain" }
    ],
    parks: [
      { x: 22, y: 25, w: 12, h: 15, name: "Cubbon Park & Vidhana Soudha Lawns" },
      { x: 30, y: 48, w: 6, h: 6, name: "Ulsoor Lake Reserve Recreation" }
    ],
    highways: [
      { path: "M 5,40 L 95,45", name: "Old Madras Road (OMR)" },
      { path: "M 60,5 L 60,95", name: "Outer Ring Road (ORR) Arterial Belt" }
    ],
    hotspots: [
      { name: "Whitefield Tech Park", lat: 12.9698, lng: 77.7499, volume: "₹210.4 Cr", intensity: 1.0, recentSalesCount: 64, trend: "up" },
      { name: "Indiranagar 100ft Road", lat: 12.9718, lng: 77.6411, volume: "₹115.6 Cr", intensity: 0.86, recentSalesCount: 22, trend: "stable" },
      { name: "Outer Ring Road (ORR) Hub", lat: 12.9345, lng: 77.6950, volume: "₹165.2 Cr", intensity: 0.94, recentSalesCount: 48, trend: "up" },
      { name: "Koramangala Block 4", lat: 12.9340, lng: 77.6210, volume: "₹88.5 Cr", intensity: 0.72, recentSalesCount: 37, trend: "up" },
      { name: "HSR Layout Sector 1", lat: 12.9110, lng: 77.6390, volume: "₹94.0 Cr", intensity: 0.80, recentSalesCount: 42, trend: "up" }
    ]
  }
};

// Generates dynamic, highly realistic mock recent transactions for the selected city
const generateMockTransactions = (cityName: string) => {
  const currentSales = [
    { type: "Apartment", desc: "Premium 3 BHK Duplex", price: "₹2.45 Cr", time: "12 mins ago", area: "Bandra West" },
    { type: "Penthouse", desc: "Super Luxury 4 BHK Skyhome", price: "₹4.80 Cr", time: "34 mins ago", area: "DLF Phase 5" },
    { type: "Commercial", desc: "Fitted Office Deskspace Floor", price: "₹2.2L / mo", time: "1 hr ago", area: "Whitefield" },
    { type: "Villa", desc: "Independent Heritage Manor", price: "₹6.10 Cr", time: "2 hrs ago", area: "Koregaon Park" },
    { type: "Apartment", desc: "Semi-Furnished 2 BHK Studio", price: "₹65K / mo", time: "3 hrs ago", area: "Saket Enclave" },
    { type: "Commercial", desc: "Tech Startup Double Wing", price: "₹4.5L / mo", time: "4 hrs ago", area: "BKC Core" },
    { type: "Apartment", desc: "Lush View 3 BHK Flat", price: "₹1.75 Cr", time: "6 hrs ago", area: "Sector 45" },
    { type: "Villa", desc: "Contemporary Dual Pool Estate", price: "₹8.90 Cr", time: "8 hrs ago", area: "Vasant Kunj" }
  ];

  // Filter to make transactions highly authentic to the actively displayed city
  const activeConfig = CITY_MAP_DATA[cityName] || CITY_MAP_DATA.Mumbai;
  return currentSales.map((sale, index) => {
    // Pick a hotspot index to dynamically associate neighborhoods correctly
    const hs = activeConfig.hotspots[index % activeConfig.hotspots.length];
    return {
      ...sale,
      area: hs.name,
      price: sale.type === "Commercial" || sale.price.includes("/ mo") 
        ? sale.price 
        : `₹ ${(Math.random() * 3 + 1).toFixed(2)} Cr`
    };
  });
};

interface ListingMapProps {
  properties: Property[];
  filterCity: string;
  onSelectProperty: (property: Property) => void;
  comparePool: Property[];
  onToggleCompare: (property: Property) => void;
  currentUserSaved: string[];
  onToggleSave: (id: string) => void | Promise<void>;
}

export default function ListingMap({
  properties,
  filterCity,
  onSelectProperty,
  comparePool,
  onToggleCompare,
  currentUserSaved,
  onToggleSave
}: ListingMapProps) {
  // Always default to Mumbai if no city is filtered, or map the parsed name
  const activeCityName = CITY_MAP_DATA[filterCity] ? filterCity : "Mumbai";
  const activeConfig = CITY_MAP_DATA[activeCityName];

  // Component States
  const [showHeatmap, setShowHeatmap] = React.useState(true);
  const [heatmapIntensity, setHeatmapIntensity] = React.useState(75); // 0 to 100
  const [heatmapRadius, setHeatmapRadius] = React.useState(60); // px
  const [heatmapSource, setHeatmapSource] = React.useState<"all" | "luxury" | "commercial" | "rental">("all");
  const [hoveredPin, setHoveredPin] = React.useState<Property | null>(null);
  const [activeHotspot, setActiveHotspot] = React.useState<any>(null);
  const [mapLedger, setMapLedger] = React.useState<any[]>([]);

  // Regenerate realistic ledger when city shifts
  React.useEffect(() => {
    setMapLedger(generateMockTransactions(activeCityName));
  }, [activeCityName]);

  // Coordinate projection from absolute Lat/Lng to local container percentage
  const getCoordinatesPercentage = (lat: number, lng: number) => {
    const { minLat, maxLat, minLng, maxLng } = activeConfig;
    
    // Bounds safeguards
    const clampedLat = Math.max(minLat, Math.min(maxLat, lat));
    const clampedLng = Math.max(minLng, Math.min(maxLng, lng));

    const x = ((clampedLng - minLng) / (maxLng - minLng)) * 100;
    // Y coordinate scales inversely because absolute CSS top=0% starts at top-edge
    const y = (1 - (clampedLat - minLat) / (maxLat - minLat)) * 100;

    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  // Filter properties situated in the currently viewed city config
  const cityFilteredProperties = properties.filter(
    (p) => p.city.toLowerCase() === activeCityName.toLowerCase()
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col lg:flex-row h-[580px] font-sans">
      
      {/* LEFT SECTION: MAP STAGE */}
      <div className="flex-1 bg-slate-950 dark:bg-slate-950 relative overflow-hidden flex flex-col group/map border-r border-slate-200 dark:border-slate-800">
        
        {/* Floating Top Control bar */}
        <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap gap-2 items-center justify-between pointer-events-none">
          
          {/* Active City Location Badge */}
          <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800 text-white flex items-center gap-1.5 shadow-md pointer-events-auto">
            <Compass className="w-4 h-4 text-[#3B82F6] animate-spin" style={{ animationDuration: "12s" }} />
            <div className="text-[11px] font-bold uppercase tracking-wider">
              <span>Map Portal: </span>
              <span className="text-[#3B82F6]">{activeCityName} Grid</span>
            </div>
          </div>

          {/* Quick Stats bar */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <div className="bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-800 text-slate-300 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#3B82F6] rounded-full animate-ping"></span>
              <span>{cityFilteredProperties.length} Properties</span>
            </div>

            {showHeatmap && (
              <div className="bg-amber-950/95 backdrop-blur-md px-2.5 py-1 rounded-md border border-amber-900/50 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <Flame className="w-3.5 h-3.5 fill-amber-500 animate-pulse" />
                <span>Heatmap Active</span>
              </div>
            )}
          </div>
        </div>

        {/* Floating Map Mode Selector & Sliders (Bottom Right) */}
        <div className="absolute bottom-3 left-3 z-30 bg-slate-900/90 backdrop-blur-sm p-3.5 rounded-xl border border-slate-800 text-white shadow-xl max-w-[280px] space-y-3 pointer-events-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1">
              <Settings className="w-3.5 h-3.5 text-[#3B82F6]" /> Map Layers
            </span>
            <span className="text-[9px] bg-[#1E293B] px-1.5 py-0.5 rounded text-slate-400 font-mono">Q2 2026</span>
          </div>

          {/* Heatmap Toggle switches */}
          <div className="flex items-center justify-between">
            <label htmlFor="heatmap-toggle" className="text-xs text-slate-300 font-medium cursor-pointer">Thermal Volume Overlay</label>
            <button
              id="heatmap-toggle"
              type="button"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`w-9 h-5 rounded-full transition-colors relative focus:outline-none ${
                showHeatmap ? "bg-amber-500" : "bg-slate-800"
              }`}
            >
              <span 
                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  showHeatmap ? "translate-x-4" : ""
                }`}
              />
            </button>
          </div>

          {showHeatmap && (
            <div className="space-y-2.5 animate-fade-in text-[11px] border-t border-slate-800/80 pt-2.5">
              
              {/* Heatmap Source selection */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Volume Parameter</label>
                <div className="grid grid-cols-2 gap-1 text-[9px] font-extrabold uppercase tracking-wider">
                  <button
                    onClick={() => setHeatmapSource("all")}
                    className={`py-1 rounded text-center border ${
                      heatmapSource === "all" ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    All Volume
                  </button>
                  <button
                    onClick={() => setHeatmapSource("luxury")}
                    className={`py-1 rounded text-center border ${
                      heatmapSource === "luxury" ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    Luxury HNW
                  </button>
                  <button
                    onClick={() => setHeatmapSource("commercial")}
                    className={`py-1 rounded text-center border ${
                      heatmapSource === "commercial" ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    Commercial
                  </button>
                  <button
                    onClick={() => setHeatmapSource("rental")}
                    className={`py-1 rounded text-center border ${
                      heatmapSource === "rental" ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    Rent Freq
                  </button>
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-400 font-medium">
                  <label htmlFor="intensity-slider" className="flex items-center gap-1"><Sliders className="w-3 h-3" /> Intensity</label>
                  <span>{heatmapIntensity}%</span>
                </div>
                <input
                  id="intensity-slider"
                  type="range"
                  min="20"
                  max="100"
                  value={heatmapIntensity}
                  onChange={(e) => setHeatmapIntensity(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer bg-slate-800 h-1 rounded"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-slate-400 font-medium">
                  <label htmlFor="radius-slider" className="flex items-center gap-1"><Layers className="w-3 h-3" /> Blur Radius</label>
                  <span>{heatmapRadius}px</span>
                </div>
                <input
                  id="radius-slider"
                  type="range"
                  min="40"
                  max="100"
                  value={heatmapRadius}
                  onChange={(e) => setHeatmapRadius(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer bg-slate-800 h-1 rounded"
                />
              </div>
            </div>
          )}
        </div>

        {/* MAP CANVAS / CANVAS PLANE */}
        <div className="flex-1 relative w-full h-full select-none overflow-hidden bg-[#0F172A] p-4">
          
          {/* Schematic SVG Map Elements Grid */}
          <svg className="absolute inset-0 w-full h-full opacity-35" preserveAspectRatio="none">
            {/* Ambient topographic map lines */}
            <path d="M -10,120 C 120,80 320,180 500,90 S 780,140 1020,120" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" />
            <path d="M -10,240 C 140,210 350,300 480,180 S 800,280 1020,240" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="2 3" />
            <path d="M -10,380 C 180,320 290,420 550,310 S 750,450 1020,380" fill="none" stroke="#334155" strokeWidth="1" />
            <path d="M -10,500 C 110,480 380,590 510,490 S 820,530 1020,500" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 2" />

            {/* Custom City Water Body Rendering */}
            {activeConfig.rivers.map((river, idx) => (
              <g key={idx}>
                <path d={river.path} fill="none" stroke="#1E40AF" strokeWidth="18" strokeLinecap="round" className="opacity-40 filter blur-xs" />
                <path d={river.path} fill="none" stroke="#3B82F6" strokeWidth="12" strokeLinecap="round" className="opacity-80" />
                <path d={river.path} fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" className="opacity-90" />
              </g>
            ))}

            {/* Schematic Highways (Golden Arterial Corridors) */}
            {activeConfig.highways.map((hw, idx) => (
              <g key={idx}>
                <path d={hw.path} fill="none" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
                <path d={hw.path} fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" className="opacity-65" strokeDasharray="5 2" />
              </g>
            ))}
          </svg>

          {/* Schematic Parks & Forests Overlay */}
          {activeConfig.parks.map((park, idx) => (
            <div
              key={idx}
              className="absolute bg-emerald-950/20 border border-emerald-900/30 rounded-lg flex items-center justify-center p-2 text-[9px] font-bold text-emerald-500 uppercase tracking-widest text-center"
              style={{
                left: `${park.x}%`,
                top: `${park.y}%`,
                width: `${park.w}%`,
                height: `${park.h}%`,
              }}
            >
              <span>{park.name}</span>
            </div>
          ))}

          {/* Schematic Labels / Landmark Text elements */}
          {activeConfig.landmarks.map((mark, idx) => (
            <div
              key={idx}
              className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5"
              style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
            >
              <span className="w-1.5 h-1.5 bg-slate-700 rounded-full border border-slate-500"></span>
              <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-500 whitespace-nowrap text-center">
                {mark.name}
              </span>
            </div>
          ))}

          {/* DYNAMIC THERMAL HEATMAP OVERLAY LAYER */}
          {showHeatmap && (
            <div className="absolute inset-0 pointer-events-none z-10 transition-all duration-500">
              {activeConfig.hotspots.map((spot, idx) => {
                const pos = getCoordinatesPercentage(spot.lat, spot.lng);
                
                // Adjust intensity dynamically based on user controls and hotspot metadata
                const scaledIntensity = spot.intensity * (heatmapIntensity / 100);
                const thermalOpacity = scaledIntensity * 0.85;
                const thermalRadius = heatmapRadius * (0.8 + spot.intensity * 0.4);

                return (
                  <div
                    key={idx}
                    className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out animate-pulse"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      width: `${thermalRadius * 2}px`,
                      height: `${thermalRadius * 2}px`,
                      background: `radial-gradient(circle, rgba(239, 68, 68, ${thermalOpacity}) 0%, rgba(245, 158, 11, ${thermalOpacity * 0.6}) 40%, rgba(251, 191, 36, ${thermalOpacity * 0.25}) 70%, transparent 100%)`,
                      mixBlendMode: "screen",
                      animationDuration: `${3 + idx}s`
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* INTERACTIVE MARKERS FOR HIGH-DENSITY VOLUME HOTSPOTS (Clickable to reveal stats) */}
          {showHeatmap && activeConfig.hotspots.map((spot, idx) => {
            const pos = getCoordinatesPercentage(spot.lat, spot.lng);
            return (
              <button
                key={`hotspot-btn-${idx}`}
                onClick={() => setActiveHotspot(spot)}
                className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2 focus:outline-none transition-transform hover:scale-115 flex flex-col items-center cursor-pointer group"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <div className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500 flex items-center justify-center animate-ping pointer-events-none" style={{ animationDuration: "2.5s" }} />
                <div className="absolute w-2.5 h-2.5 bg-amber-500 rounded-full border border-slate-950 shadow-lg group-hover:bg-red-500 transition-colors" />
                
                {/* Micro tooltip label for transaction strength */}
                <span className="hidden group-hover:flex absolute -bottom-5 bg-slate-900 border border-slate-700 text-white text-[8px] font-mono px-1 py-0.5 rounded whitespace-nowrap">
                  {spot.name}: {spot.volume}
                </span>
              </button>
            );
          })}

          {/* PROPERTY VERIFIED LISTINGS PINS AND TOOLTIPS */}
          {cityFilteredProperties.map((p) => {
            const pos = getCoordinatesPercentage(p.location.lat, p.location.lng);
            const isSaved = currentUserSaved.includes(p.id);

            return (
              <div
                key={`property-pin-${p.id}`}
                className="absolute z-25 transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredPin(p)}
                  onMouseLeave={() => setHoveredPin(null)}
                  onClick={() => onSelectProperty(p)}
                  className="relative group/pin focus:outline-none cursor-pointer p-2 flex items-center justify-center transition-all hover:scale-120"
                >
                  <div className="absolute w-8 h-8 rounded-full bg-blue-500/25 scale-0 group-hover/pin:scale-100 transition-transform duration-300" />
                  
                  {/* Distinct pin icon style depending on Furnishing/Type */}
                  <div className="p-1 bg-[#3B82F6] hover:bg-blue-600 text-white rounded shadow-md border border-white flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>

                  {/* High Density mini price tag overlaying pin */}
                  <span className="absolute -top-3.5 bg-slate-900 border border-slate-800 text-white text-[8px] font-extrabold px-1 py-0.2 rounded shadow-xs opacity-0 group-hover/pin:opacity-100 transition-opacity">
                    ₹{(p.price / 10000000).toFixed(1)}Cr
                  </span>
                </button>

                {/* Floating Preview Card on Pin Hover */}
                {hoveredPin?.id === p.id && (
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl shadow-xl w-52 pointer-events-none animate-fade-in text-slate-800 dark:text-slate-200">
                    <div className="relative h-20 w-full overflow-hidden rounded-md mb-2 bg-slate-100 dark:bg-slate-800">
                      <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                      <span className="absolute top-1 left-1 px-1.5 py-0.2 text-[8px] font-bold uppercase rounded bg-[#3B82F6] text-white">
                        {p.type === "buy" ? "Sale" : "Rent"}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-[10px] font-extrabold line-clamp-1">{p.title}</h4>
                      <p className="text-[9px] text-[#3B82F6] dark:text-blue-400 font-extrabold">
                        {p.type === "buy" ? `₹ ${(p.price / 10000000).toFixed(2)} Cr` : `₹ ${(p.price / 1000).toFixed(0)} K / mo`}
                      </p>
                      <div className="flex justify-between items-center text-[8px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-1 mt-1 font-bold">
                        <span>{p.bedrooms} BHK</span>
                        <span>{p.area} SQFT</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* ACTIVE HOTSPOT SPECIFIC REPORT OVERLAY POPUP */}
          {activeHotspot && (
            <div className="absolute bottom-3 right-3 left-3 md:left-auto md:w-80 z-30 bg-slate-900 border border-slate-700/80 p-4 rounded-xl text-white shadow-2xl animate-fade-in space-y-3 pointer-events-auto">
              <div className="flex items-start justify-between border-b border-slate-800 pb-2">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-amber-500" /> Hotspot Analytica
                  </h3>
                  <p className="text-[10px] text-slate-400">Micro-market recent trades data</p>
                </div>
                <button
                  onClick={() => setActiveHotspot(null)}
                  className="p-1 hover:bg-slate-800 rounded transition-colors text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-bold tracking-wider">Sector Hub</span>
                  <span className="font-bold text-slate-200">{activeHotspot.name}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-bold tracking-wider">Mo. Volume</span>
                  <span className="font-bold text-amber-400">{activeHotspot.volume}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-bold tracking-wider">Deals Closed</span>
                  <span className="font-bold text-slate-200">{activeHotspot.recentSalesCount} properties</span>
                </div>
                <div>
                  <span className="block text-[8px] text-slate-500 uppercase font-bold tracking-wider">Growth Trend</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> Strong
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-slate-300 leading-normal italic">
                RERA database registry records indicate heavy commercial and luxury residential acquisitions in {activeHotspot.name} in the last 15 days.
              </p>

              <button
                onClick={() => {
                  setActiveHotspot(null);
                  alert(`Showing active listings in ${activeHotspot.name}...`);
                }}
                className="w-full bg-[#3B82F6] hover:bg-blue-600 py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-colors"
              >
                Focus Market Area
              </button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SECTION: TRANSACTION LEDGER & SIDEBAR */}
      <div className="w-full lg:w-80 flex flex-col bg-slate-50 dark:bg-slate-900/40 p-4 space-y-4 overflow-y-auto">
        
        {/* Ledger Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-1.5 text-[#3B82F6] dark:text-blue-400 mb-1">
            <TrendingUp className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Transactions Ledger
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            Recent verified transactions from sub-registrar offices
          </p>
        </div>

        {/* Ledger list of sales */}
        <div className="flex-1 space-y-2.5 max-h-[340px] lg:max-h-none overflow-y-auto pr-1">
          {mapLedger.map((sale, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl flex items-center justify-between gap-3 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] uppercase tracking-wider font-extrabold bg-[#1E293B] dark:bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded">
                    {sale.type}
                  </span>
                  <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold">
                    {sale.time}
                  </span>
                </div>
                <p className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200 line-clamp-1">
                  {sale.desc}
                </p>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 flex items-center gap-0.5">
                  <MapPin className="w-2.5 h-2.5 text-[#3B82F6]" /> {sale.area}
                </p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400">
                  {sale.price}
                </span>
                <span className="block text-[8px] text-emerald-500 uppercase font-extrabold">
                  SECURE
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Ledger Bottom Promo / Information */}
        <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl space-y-1.5">
          <h4 className="text-[10px] font-extrabold text-amber-700 dark:text-amber-400 flex items-center gap-1 uppercase tracking-wider">
            <Info className="w-3.5 h-3.5" /> High-Density Volume Alerts
          </h4>
          <p className="text-[10px] text-amber-900/80 dark:text-amber-300/80 leading-normal">
            Bandra West and Golf Course Road are registering high transaction heat indices (+12.4% last month). Demand metrics are extreme.
          </p>
        </div>
      </div>
    </div>
  );
}
