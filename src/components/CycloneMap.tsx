import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { 
  CycloneData, 
  LayerVisibility, 
  RadarStation, 
  OceanBuoy 
} from '../types';
import { mockRadarStations, mockOceanBuoys } from '../data/mockCyclones';
import { 
  Eye, 
  EyeOff, 
  Layers, 
  Maximize2, 
  Minimize2, 
  Crosshair, 
  Radio, 
  Anchor, 
  Wind,
  MapPin
} from 'lucide-react';
import { soundFx } from '../utils/audio';

interface CycloneMapProps {
  activeStorm: CycloneData;
  isPredicted: boolean;
  isActualRevealed: boolean;
  activeTimeStep: string;
  units: 'kt' | 'kmh';
  layers: LayerVisibility;
  onToggleLayer: (layer: keyof LayerVisibility) => void;
}

export function CycloneMap({
  activeStorm,
  isPredicted,
  isActualRevealed,
  activeTimeStep,
  units,
  layers,
  onToggleLayer
}: CycloneMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  // Layer groups refs
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);
  const obsLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const predLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const actLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const ensembleLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const coneLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const radiiLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const radarLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const buoyLayerGroupRef = useRef<L.LayerGroup | null>(null);
  const eyeMarkerRef = useRef<L.Marker | null>(null);

  const [cursorPos, setCursorPos] = useState<{ lat: number; lng: number; distKm: number; distNm: number } | null>(null);
  const [mapBaseTheme, setMapBaseTheme] = useState<'dark' | 'satellite' | 'ocean'>('dark');
  const [isLegendOpen, setIsLegendOpen] = useState<boolean>(true);

  // Calculate distance between two lat/lng points using Haversine
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const dKm = R * c;
    const dNm = dKm * 0.539957;
    return { dKm: Math.round(dKm), dNm: Math.round(dNm) };
  };

  // 1. Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: activeStorm.currentPos,
      zoom: 5,
      zoomControl: false,
      attributionControl: false
    });

    // Custom zoom control in bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Attribution
    L.control.attribution({ position: 'bottomleft', prefix: 'MET-OPS TELEMETRY' }).addTo(map);

    // Base Tile Layer (Dark Matter / OpenStreetMap inverted)
    const tileLayer = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      {
        subdomains: 'abcd',
        maxZoom: 19,
        className: 'dark-carto-tiles'
      }
    ).addTo(map);
    baseTileLayerRef.current = tileLayer;

    // Create Layer Groups
    obsLayerGroupRef.current = L.layerGroup().addTo(map);
    predLayerGroupRef.current = L.layerGroup().addTo(map);
    actLayerGroupRef.current = L.layerGroup().addTo(map);
    ensembleLayerGroupRef.current = L.layerGroup().addTo(map);
    coneLayerGroupRef.current = L.layerGroup().addTo(map);
    radiiLayerGroupRef.current = L.layerGroup().addTo(map);
    radarLayerGroupRef.current = L.layerGroup().addTo(map);
    buoyLayerGroupRef.current = L.layerGroup().addTo(map);

    // Mouse move event for cursor coordinate & distance tracker
    map.on('mousemove', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      const stormPos = activeStorm.currentPos;
      const dist = calculateDistance(lat, lng, stormPos[0], stormPos[1]);
      setCursorPos({
        lat: Number(lat.toFixed(2)),
        lng: Number(lng.toFixed(2)),
        distKm: dist.dKm,
        distNm: dist.dNm
      });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // 2. Change Base Map Tile Theme
  useEffect(() => {
    if (!mapInstanceRef.current || !baseTileLayerRef.current) return;
    mapInstanceRef.current.removeLayer(baseTileLayerRef.current);

    let newUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    let className = 'dark-carto-tiles';

    if (mapBaseTheme === 'satellite') {
      newUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      className = '';
    } else if (mapBaseTheme === 'ocean') {
      newUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      className = 'dark-map-tiles';
    }

    const newTileLayer = L.tileLayer(newUrl, {
      subdomains: 'abcd',
      maxZoom: 19,
      className
    }).addTo(mapInstanceRef.current);

    baseTileLayerRef.current = newTileLayer;
  }, [mapBaseTheme]);

  // 3. Render Cyclone Tracks, Radar Stations, Buoys & Models
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear all layers
    obsLayerGroupRef.current?.clearLayers();
    predLayerGroupRef.current?.clearLayers();
    actLayerGroupRef.current?.clearLayers();
    ensembleLayerGroupRef.current?.clearLayers();
    coneLayerGroupRef.current?.clearLayers();
    radiiLayerGroupRef.current?.clearLayers();
    radarLayerGroupRef.current?.clearLayers();
    buoyLayerGroupRef.current?.clearLayers();

    // Determine current interpolated position based on activeTimeStep
    let currentFocusPos = activeStorm.currentPos;
    let focusWind = activeStorm.wind;
    let focusPressure = activeStorm.pressure;
    let focusCat = activeStorm.category;

    if (activeTimeStep !== '0H') {
      const predStep = activeStorm.predictedTrack.find((p) => p.timeStep === activeTimeStep);
      if (predStep) {
        currentFocusPos = [predStep.lat, predStep.lng];
        focusWind = predStep.windSpeedKt;
        focusPressure = predStep.pressureHpa;
        focusCat = predStep.category;
      }
    }

    // --- A. OBSERVED TRACK (Cyan #00e5ff) ---
    if (layers.observedPath && obsLayerGroupRef.current) {
      const obsCoords: [number, number][] = activeStorm.observedTrack.map((p) => [p.lat, p.lng]);

      // Solid Cyan Polyline
      L.polyline(obsCoords, {
        color: '#00e5ff',
        weight: 3,
        opacity: 0.9
      }).addTo(obsLayerGroupRef.current);

      // Intermediate Nodes
      activeStorm.observedTrack.forEach((point) => {
        const circle = L.circleMarker([point.lat, point.lng], {
          radius: point.timeStep === '0H' ? 6 : 4,
          color: '#00e5ff',
          fillColor: '#0a1420',
          fillOpacity: 1,
          weight: 2
        });

        circle.bindTooltip(
          `<div class="font-mono text-[11px] p-1">
            <strong class="text-[#00e5ff]">${point.timeStep} OBSERVED</strong><br/>
            <span>Time: ${point.timestampUTC} UTC</span><br/>
            <span>Wind: ${units === 'kt' ? `${point.windSpeedKt} kt` : `${point.windSpeedKmh} km/h`}</span><br/>
            <span>Pres: ${point.pressureHpa} hPa</span>
          </div>`,
          { className: 'leaflet-popup-content-wrapper', sticky: true }
        );

        circle.addTo(obsLayerGroupRef.current!);
      });
    }

    // --- B. EYE PULSING ICON ---
    const customEyeIcon = L.divIcon({
      className: 'pulse-icon',
      html: `
        <div class="pulse-ring-outer"></div>
        <div class="pulse-ring"></div>
        <div class="pulse-dot"></div>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 24]
    });

    const eyeMarker = L.marker(currentFocusPos, { icon: customEyeIcon });
    eyeMarker.bindPopup(
      `<div class="font-mono text-[12px] p-1">
        <div class="font-bold text-[#00e5ff] text-[13px] mb-1">${activeStorm.name}</div>
        <div class="text-[#bdc7d8] mb-1.5">${focusCat}</div>
        <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
          <span class="text-[#8f9196]">TIMESTEP:</span> <span class="text-[#e4e2e3] font-bold">${activeTimeStep}</span>
          <span class="text-[#8f9196]">LOCATION:</span> <span class="text-[#e4e2e3]">${currentFocusPos[0].toFixed(1)}°N, ${currentFocusPos[1].toFixed(1)}°E</span>
          <span class="text-[#8f9196]">WIND:</span> <span class="text-[#00e5ff] font-bold">${units === 'kt' ? `${focusWind} kt` : `${Math.round(focusWind * 1.852)} km/h`}</span>
          <span class="text-[#8f9196]">PRESSURE:</span> <span class="text-[#ffba38]">${focusPressure} hPa</span>
        </div>
      </div>`,
      { closeButton: false }
    );

    eyeMarker.addTo(obsLayerGroupRef.current!);
    eyeMarkerRef.current = eyeMarker;

    // --- C. UNCERTAINTY CONE (Amber Polygon) ---
    if (layers.uncertaintyCone && isPredicted && coneLayerGroupRef.current) {
      L.polygon(activeStorm.uncertaintyCone, {
        color: '#ffba38',
        weight: 1,
        fillColor: '#ffba38',
        fillOpacity: 0.15,
        dashArray: '4, 4'
      }).addTo(coneLayerGroupRef.current);
    }

    // --- D. PREDICTED TRACK (Amber #ffba38 Dashed) ---
    if (layers.predConsensus && isPredicted && predLayerGroupRef.current) {
      const predCoords: [number, number][] = activeStorm.predictedTrack.map((p) => [p.lat, p.lng]);

      L.polyline(predCoords, {
        color: '#ffba38',
        weight: 2.5,
        dashArray: '6, 6',
        opacity: 0.95
      }).addTo(predLayerGroupRef.current);

      activeStorm.predictedTrack.slice(1).forEach((point) => {
        const circle = L.circleMarker([point.lat, point.lng], {
          radius: 5,
          color: '#ffba38',
          fillColor: '#1d1100',
          fillOpacity: 1,
          weight: 2
        });

        circle.bindTooltip(
          `<div class="font-mono text-[11px] p-1">
            <strong class="text-[#ffba38]">${point.timeStep} CONSENSUS FORECAST</strong><br/>
            <span>Pos: ${point.lat.toFixed(1)}°N, ${point.lng.toFixed(1)}°E</span><br/>
            <span>Wind: ${units === 'kt' ? `${point.windSpeedKt} kt` : `${point.windSpeedKmh} km/h`}</span><br/>
            <span>Pres: ${point.pressureHpa} hPa</span><br/>
            <span class="text-[#8f9196]">Cat: ${point.category}</span>
          </div>`,
          { className: 'leaflet-popup-content-wrapper', sticky: true }
        );

        circle.addTo(predLayerGroupRef.current!);
      });
    }

    // --- E. ENSEMBLE SPAGHETTI MODELS ---
    if (layers.ensembleModels && isPredicted && ensembleLayerGroupRef.current) {
      activeStorm.ensembleModels.forEach((model) => {
        const polyline = L.polyline(model.track, {
          color: model.color,
          weight: 1.5,
          opacity: 0.75,
          dashArray: '3, 4'
        });

        polyline.bindTooltip(
          `<div class="font-mono text-[11px]">
            <strong style="color: ${model.color}">${model.name}</strong> (${model.agency})
          </div>`,
          { sticky: true }
        );

        polyline.addTo(ensembleLayerGroupRef.current!);
      });
    }

    // --- F. ACTUAL TRACK VERIFICATION (Emerald #4ade80) ---
    if (layers.actualVerification && isActualRevealed && actLayerGroupRef.current) {
      const actCoords: [number, number][] = activeStorm.actualTrack.map((p) => [p.lat, p.lng]);

      L.polyline(actCoords, {
        color: '#4ade80',
        weight: 3,
        opacity: 0.95
      }).addTo(actLayerGroupRef.current);

      activeStorm.actualTrack.slice(1).forEach((point) => {
        const circle = L.circleMarker([point.lat, point.lng], {
          radius: 5,
          color: '#4ade80',
          fillColor: '#0a1420',
          fillOpacity: 1,
          weight: 2
        });

        circle.bindTooltip(
          `<div class="font-mono text-[11px] p-1">
            <strong class="text-[#4ade80]">${point.timeStep} ACTUAL RECONNAISSANCE</strong><br/>
            <span>Pos: ${point.lat.toFixed(1)}°N, ${point.lng.toFixed(1)}°E</span><br/>
            <span>Wind: ${units === 'kt' ? `${point.windSpeedKt} kt` : `${point.windSpeedKmh} km/h`}</span><br/>
            <span>Pres: ${point.pressureHpa} hPa</span>
          </div>`,
          { className: 'leaflet-popup-content-wrapper', sticky: true }
        );

        circle.addTo(actLayerGroupRef.current!);
      });
    }

    // --- G. WIND RADII ZONES ---
    if (layers.windRadii && radiiLayerGroupRef.current) {
      const r34Circle = L.circle(currentFocusPos, {
        radius: 120 * 1852, // 120nm in meters
        color: '#00e5ff',
        weight: 1,
        fillColor: '#00e5ff',
        fillOpacity: 0.06,
        dashArray: '4, 4'
      });
      r34Circle.bindTooltip('<span class="font-mono text-[10px] text-[#00e5ff]">34kt Gale Radii (~220km)</span>', { sticky: true });
      r34Circle.addTo(radiiLayerGroupRef.current);

      const r50Circle = L.circle(currentFocusPos, {
        radius: 65 * 1852, // 65nm
        color: '#ffba38',
        weight: 1,
        fillColor: '#ffba38',
        fillOpacity: 0.1,
        dashArray: '3, 3'
      });
      r50Circle.bindTooltip('<span class="font-mono text-[10px] text-[#ffba38]">50kt Storm Radii (~120km)</span>', { sticky: true });
      r50Circle.addTo(radiiLayerGroupRef.current);

      const r64Circle = L.circle(currentFocusPos, {
        radius: 35 * 1852, // 35nm
        color: '#ffb4ab',
        weight: 1,
        fillColor: '#93000a',
        fillOpacity: 0.18
      });
      r64Circle.bindTooltip('<span class="font-mono text-[10px] text-[#ffb4ab]">64kt Hurricane Core (~65km)</span>', { sticky: true });
      r64Circle.addTo(radiiLayerGroupRef.current);
    }

    // --- H. COASTAL RADAR STATIONS ---
    if (layers.radarStations && radarLayerGroupRef.current) {
      mockRadarStations.forEach((station) => {
        // Station Coverage Range Ring
        L.circle(station.location, {
          radius: station.rangeKm * 1000,
          color: '#8f9196',
          weight: 0.8,
          fillColor: '#00e5ff',
          fillOpacity: 0.02,
          dashArray: '2, 4'
        }).addTo(radarLayerGroupRef.current!);

        // Station Icon
        const radarMarker = L.circleMarker(station.location, {
          radius: 4,
          color: station.status === 'ACTIVE_SWEEP' ? '#00e5ff' : '#bdc7d8',
          fillColor: '#0a1420',
          fillOpacity: 1,
          weight: 2
        });

        radarMarker.bindPopup(
          `<div class="font-mono text-[11px] p-1">
            <div class="font-bold text-[#e4e2e3]">${station.name}</div>
            <div class="text-[10px] text-[#00e5ff] mb-1">STATUS: ${station.status} (${station.frequency})</div>
            <div>Range: ${station.rangeKm} km</div>
            <div>Obs Wind: ${station.windReading || 'N/A'}</div>
            <div>Precip Rate: ${station.rainRate || '0.0 mm/hr'}</div>
          </div>`
        );

        radarMarker.addTo(radarLayerGroupRef.current!);
      });
    }

    // --- I. OCEAN BUOYS ---
    if (layers.oceanBuoys && buoyLayerGroupRef.current) {
      mockOceanBuoys.forEach((buoy) => {
        const buoyMarker = L.circleMarker(buoy.location, {
          radius: 4,
          color: '#ffba38',
          fillColor: '#1b1b1c',
          fillOpacity: 1,
          weight: 2
        });

        buoyMarker.bindPopup(
          `<div class="font-mono text-[11px] p-1">
            <div class="font-bold text-[#ffba38]">${buoy.name}</div>
            <div class="text-[#8f9196] text-[10px] mb-1">ID: ${buoy.id}</div>
            <div>Sea Temp (SST): <strong class="text-[#e4e2e3]">${buoy.sst}°C</strong></div>
            <div>Wave Height: <strong class="text-[#00e5ff]">${buoy.waveHeightM} m</strong></div>
            <div>Pressure: <strong>${buoy.pressureHpa} hPa</strong></div>
            <div>Wind Gust: <strong>${buoy.windGustKt} kt</strong></div>
          </div>`
        );

        buoyMarker.addTo(buoyLayerGroupRef.current!);
      });
    }
  }, [activeStorm, isPredicted, isActualRevealed, activeTimeStep, units, layers]);

  // Recenter map when storm changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    
    // Smooth pan and zoom to storm location
    const obsCoords: [number, number][] = activeStorm.observedTrack.map((p) => [p.lat, p.lng]);
    if (isPredicted) {
      const predCoords: [number, number][] = activeStorm.predictedTrack.map((p) => [p.lat, p.lng]);
      const group = L.featureGroup([L.polyline(obsCoords), L.polyline(predCoords)]);
      map.fitBounds(group.getBounds(), { padding: [60, 60], maxZoom: 7 });
    } else {
      map.setView(activeStorm.currentPos, 5.5, { animate: true });
    }
  }, [activeStorm.id, isPredicted]);

  const handleCenterStorm = () => {
    soundFx.playClick();
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(activeStorm.currentPos, 6, { animate: true });
    }
  };

  return (
    <main id="main-map-viewport" className="flex-1 relative flex flex-col h-full overflow-hidden select-none bg-[#0a1420]">
      {/* Map Element */}
      <div id="map" ref={mapContainerRef} className="flex-1 w-full h-full relative z-0" />

      {/* Top Floating Map Controls Toolbar */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        {/* Recenter Button */}
        <button
          id="btn-recenter-storm"
          onClick={handleCenterStorm}
          title="Recenter Map on Storm Eye"
          className="h-8 px-2.5 bg-[#131314]/90 hover:bg-[#1f1f20] border border-[#2a343f] hover:border-[#00e5ff] text-[#e4e2e3] hover:text-[#00e5ff] font-mono text-[11px] flex items-center gap-1.5 backdrop-blur-sm transition-all"
        >
          <Crosshair className="w-3.5 h-3.5 text-[#00e5ff]" />
          <span>CENTER EYE</span>
        </button>

        {/* Map Base Theme Switcher */}
        <div className="flex items-center bg-[#131314]/90 border border-[#2a343f] backdrop-blur-sm text-[10px] font-mono">
          <button
            onClick={() => {
              soundFx.playClick();
              setMapBaseTheme('dark');
            }}
            className={`px-2 py-1.5 transition-colors ${
              mapBaseTheme === 'dark' ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold' : 'text-[#8f9196] hover:text-[#e4e2e3]'
            }`}
          >
            TACTICAL DARK
          </button>
          <div className="w-px h-4 bg-[#2a343f]"></div>
          <button
            onClick={() => {
              soundFx.playClick();
              setMapBaseTheme('satellite');
            }}
            className={`px-2 py-1.5 transition-colors ${
              mapBaseTheme === 'satellite' ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold' : 'text-[#8f9196] hover:text-[#e4e2e3]'
            }`}
          >
            SATELLITE
          </button>
          <div className="w-px h-4 bg-[#2a343f]"></div>
          <button
            onClick={() => {
              soundFx.playClick();
              setMapBaseTheme('ocean');
            }}
            className={`px-2 py-1.5 transition-colors ${
              mapBaseTheme === 'ocean' ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold' : 'text-[#8f9196] hover:text-[#e4e2e3]'
            }`}
          >
            RADAR GRID
          </button>
        </div>
      </div>

      {/* Floating Telemetry Layers Legend Box (Exact Match to Prototype) */}
      <div 
        id="floating-telemetry-legend"
        className="absolute top-3 right-3 z-10 bg-[#131314]/95 border border-[#2a343f] p-3 backdrop-blur-md text-left w-64 shadow-2xl transition-all"
      >
        <div className="flex justify-between items-center mb-2.5 pb-1.5 border-b border-[#2a343f]">
          <div className="text-[11px] font-mono font-bold tracking-[0.08em] text-[#8f9196] uppercase flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#00e5ff]" />
            <span>TELEMETRY LAYERS</span>
          </div>
          <button
            onClick={() => setIsLegendOpen(!isLegendOpen)}
            className="text-[#8f9196] hover:text-[#e4e2e3] p-0.5"
            title={isLegendOpen ? 'Collapse Layers' : 'Expand Layers'}
          >
            {isLegendOpen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
          </button>
        </div>

        {isLegendOpen && (
          <div className="space-y-2 text-[12px] font-mono">
            {/* Observed Path */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('observedPath');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="w-4 h-0 border-t-2 border-[#00e5ff]"></div>
                <span className={`text-[11px] ${layers.observedPath ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Observed Path
                </span>
              </div>
              {layers.observedPath ? <Eye className="w-3 h-3 text-[#00e5ff]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Pred Consensus */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('predConsensus');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="w-4 h-0 border-t-2 border-dashed border-[#ffba38]"></div>
                <span className={`text-[11px] ${layers.predConsensus ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Pred (Consensus)
                </span>
              </div>
              {layers.predConsensus ? <Eye className="w-3 h-3 text-[#ffba38]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Actual Verification */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('actualVerification');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="w-4 h-0 border-t-2 border-[#4ade80]"></div>
                <span className={`text-[11px] ${layers.actualVerification ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Actual Verification
                </span>
              </div>
              {layers.actualVerification ? <Eye className="w-3 h-3 text-[#4ade80]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Uncertainty Cone */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('uncertaintyCone');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 bg-[#ffba38]/20 border border-dashed border-[#ffba38]"></div>
                <span className={`text-[11px] ${layers.uncertaintyCone ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Cone of Uncertainty
                </span>
              </div>
              {layers.uncertaintyCone ? <Eye className="w-3 h-3 text-[#ffba38]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Wind Radii */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('windRadii');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Wind className="w-3.5 h-3.5 text-[#00e5ff]" />
                <span className={`text-[11px] ${layers.windRadii ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Wind Radii (34/50/64kt)
                </span>
              </div>
              {layers.windRadii ? <Eye className="w-3 h-3 text-[#00e5ff]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Coastal Radars */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('radarStations');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Radio className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span className={`text-[11px] ${layers.radarStations ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  Doppler Radars (DWR)
                </span>
              </div>
              {layers.radarStations ? <Eye className="w-3 h-3 text-[#60a5fa]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>

            {/* Ocean Buoys */}
            <div 
              onClick={() => {
                soundFx.playClick();
                onToggleLayer('oceanBuoys');
              }}
              className="flex items-center justify-between cursor-pointer hover:bg-[#1b1b1c] p-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Anchor className="w-3.5 h-3.5 text-[#ffba38]" />
                <span className={`text-[11px] ${layers.oceanBuoys ? 'text-[#e4e2e3]' : 'text-[#8f9196] line-through'}`}>
                  NIOT Ocean Buoys
                </span>
              </div>
              {layers.oceanBuoys ? <Eye className="w-3 h-3 text-[#ffba38]" /> : <EyeOff className="w-3 h-3 text-[#8f9196]" />}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Telemetry & Crosshair Coordinate Readout */}
      {cursorPos && (
        <div 
          id="coordinate-telemetry-readout"
          className="absolute bottom-3 left-3 z-10 bg-[#0a1420]/90 border border-[#2a343f] px-3 py-1.5 backdrop-blur-md flex items-center gap-4 text-[11px] font-mono text-[#bdc7d8]"
        >
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#00e5ff]" />
            <span>CURSOR:</span>
            <span className="text-[#e4e2e3] font-bold">
              {Math.abs(cursorPos.lat)}°{cursorPos.lat >= 0 ? 'N' : 'S'}, {Math.abs(cursorPos.lng)}°{cursorPos.lng >= 0 ? 'E' : 'W'}
            </span>
          </div>

          <div className="w-px h-3.5 bg-[#2a343f]"></div>

          <div>
            <span className="text-[#8f9196]">RANGE TO EYE:</span>{' '}
            <span className="text-[#00e5ff] font-bold">{cursorPos.distNm} NM</span>{' '}
            <span className="text-[#8f9196] text-[10px]">({cursorPos.distKm} km)</span>
          </div>
        </div>
      )}
    </main>
  );
}
