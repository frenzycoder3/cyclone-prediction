import { useState } from 'react';
import { 
  Satellite, 
  Sparkles, 
  History, 
  ChevronDown, 
  Info, 
  Activity, 
  ShieldAlert, 
  Wind, 
  Gauge, 
  Navigation,
  Eye,
  Waves
} from 'lucide-react';
import { CycloneData } from '../types';
import { soundFx } from '../utils/audio';

interface SidebarProps {
  cyclones: Record<string, CycloneData>;
  selectedStormKey: string;
  onSelectStorm: (key: string) => void;
  onRunPrediction: () => void;
  onRevealActual: () => void;
  isPredicting: boolean;
  isPredicted: boolean;
  isActualRevealed: boolean;
  units: 'kt' | 'kmh';
}

export function Sidebar({
  cyclones,
  selectedStormKey,
  onSelectStorm,
  onRunPrediction,
  onRevealActual,
  isPredicting,
  isPredicted,
  isActualRevealed,
  units
}: SidebarProps) {
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const activeStorm = cyclones[selectedStormKey] || Object.values(cyclones)[0];

  const currentLat = activeStorm.currentPos[0].toFixed(1);
  const currentLng = activeStorm.currentPos[1].toFixed(1);

  const displayWind = units === 'kt' ? `${activeStorm.wind}` : `${activeStorm.windKmh}`;
  const windUnitLabel = units === 'kt' ? 'kt' : 'km/h';
  const displayGust = units === 'kt' ? `${activeStorm.gustKt} kt` : `${Math.round(activeStorm.gustKt * 1.852)} km/h`;

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Super Cyclonic Storm':
        return 'text-[#ffb4ab] border-[#93000a] bg-[#93000a]/20';
      case 'Extremely Severe Cyclonic Storm':
      case 'Very Severe Cyclonic Storm':
        return 'text-[#ffba38] border-[#ffba38]/50 bg-[#ffba38]/10';
      case 'Severe Cyclonic Storm':
        return 'text-[#00e5ff] border-[#00e5ff]/50 bg-[#00e5ff]/10';
      default:
        return 'text-[#4ade80] border-[#4ade80]/50 bg-[#4ade80]/10';
    }
  };

  return (
    <aside 
      id="ops-control-sidebar"
      className="bg-[#131314] border-r border-[#2a343f] h-full w-80 md:w-96 shrink-0 flex flex-col py-3 px-4 z-20 tech-grid overflow-y-auto select-none"
    >
      {/* Header Info */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#00e5ff] rounded-none"></div>
            <h2 className="text-[12px] font-mono font-bold text-[#e4e2e3] tracking-wider">
              OPS_CTR_01
            </h2>
          </div>
          <span className="text-[12px] font-mono text-[#00e5ff] flex items-center gap-1.5 bg-[#0a1420] px-2 py-0.5 border border-[#2a343f]">
            <Satellite className="w-3.5 h-3.5 animate-pulse" />
            <span>UTC LIVE</span>
          </span>
        </div>
        <div className="w-full h-px bg-[#2a343f] my-2"></div>
      </div>

      {/* Storm Selector */}
      <div className="mb-4">
        <label 
          htmlFor="stormSelector"
          className="block text-[11px] font-mono font-bold tracking-[0.08em] text-[#8f9196] mb-1.5 uppercase"
        >
          ACTIVE SYSTEM SELECTOR
        </label>
        <div className="relative">
          <select
            id="stormSelector"
            value={selectedStormKey}
            onChange={(e) => {
              soundFx.playClick();
              onSelectStorm(e.target.value);
            }}
            className="w-full bg-[#1b1b1c] border border-[#2a343f] hover:border-[#00e5ff] text-[13px] font-mono text-[#e4e2e3] py-2 px-3 rounded-none focus:outline-none focus:border-[#00e5ff] appearance-none cursor-pointer transition-colors"
          >
            {Object.values(cyclones).map((storm) => (
              <option key={storm.id} value={storm.id} className="bg-[#131314] text-[#e4e2e3]">
                {storm.name} ({storm.code})
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#8f9196] absolute right-2.5 top-2.5 pointer-events-none" />
        </div>
      </div>

      {/* Storm Readout Card */}
      <div className="mb-4 flex-1">
        <div className="bg-[#0a1420] border border-[#2a343f] p-3.5 relative">
          {/* Top Status Header */}
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span id="readoutName" className="text-[14px] font-mono font-bold text-[#00e5ff] tracking-wide">
                {activeStorm.name}
              </span>
              <span className="text-[10px] font-mono text-[#8f9196]">[{activeStorm.code}]</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></span>
            </div>
          </div>

          {/* Key Metric Rows */}
          <div className="space-y-2.5 text-[12px] font-mono">
            {/* Category */}
            <div className="flex justify-between items-center border-b border-[#2a343f]/60 pb-2">
              <span className="text-[#8f9196]">CATEGORY</span>
              <span 
                id="readoutCat" 
                className={`px-1.5 py-0.5 text-[11px] font-bold uppercase border ${getCategoryColor(activeStorm.category)}`}
              >
                {activeStorm.category}
              </span>
            </div>

            {/* Position */}
            <div className="flex justify-between items-center border-b border-[#2a343f]/60 pb-2">
              <span className="text-[#8f9196] flex items-center gap-1">
                <Navigation className="w-3 h-3 text-[#8f9196]" />
                <span>POS (LAT/LON)</span>
              </span>
              <span id="readoutPos" className="text-[#e4e2e3] font-semibold">
                {currentLat}°N, {currentLng}°E
              </span>
            </div>

            {/* Max Sustained Wind */}
            <div className="flex justify-between items-center border-b border-[#2a343f]/60 pb-2">
              <span className="text-[#8f9196] flex items-center gap-1">
                <Wind className="w-3 h-3 text-[#00e5ff]" />
                <span>MAX SUST WIND</span>
              </span>
              <span className="text-[#00e5ff] font-bold text-[14px]">
                <span id="readoutWind">{displayWind}</span>{' '}
                <span className="text-[10px] text-[#8f9196] font-normal">{windUnitLabel}</span>
              </span>
            </div>

            {/* Min Pressure */}
            <div className="flex justify-between items-center border-b border-[#2a343f]/60 pb-2">
              <span className="text-[#8f9196] flex items-center gap-1">
                <Gauge className="w-3 h-3 text-[#ffba38]" />
                <span>MIN PRESSURE</span>
              </span>
              <span className="text-[#e4e2e3] font-semibold">
                <span id="readoutPress">{activeStorm.pressure}</span>{' '}
                <span className="text-[10px] text-[#8f9196]">hPa</span>
              </span>
            </div>

            {/* Movement */}
            <div className="flex justify-between items-center border-b border-[#2a343f]/60 pb-2">
              <span className="text-[#8f9196] flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#8f9196]" />
                <span>MOVEMENT</span>
              </span>
              <span id="readoutMove" className="text-[#e4e2e3]">
                {activeStorm.movement}
              </span>
            </div>

            {/* Expandable Advanced Telemetry Details */}
            {showAdvanced && (
              <div className="pt-1 space-y-2 border-t border-[#2a343f] text-[11px] text-[#c5c6cc]">
                <div className="flex justify-between items-center">
                  <span className="text-[#8f9196] flex items-center gap-1">
                    <Wind className="w-3 h-3 text-[#ffb4ab]" />
                    <span>PEAK GUSTS</span>
                  </span>
                  <span className="text-[#ffb4ab] font-bold">{displayGust}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#8f9196] flex items-center gap-1">
                    <Eye className="w-3 h-3 text-[#00e5ff]" />
                    <span>EYE DIAMETER</span>
                  </span>
                  <span>{activeStorm.eyeDiameterKm > 0 ? `${activeStorm.eyeDiameterKm} km` : 'Ragged / No Eye'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#8f9196] flex items-center gap-1">
                    <Waves className="w-3 h-3 text-[#60a5fa]" />
                    <span>STORM SURGE</span>
                  </span>
                  <span>+{activeStorm.stormSurgeM} m</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#8f9196]">DVORAK T-NUM</span>
                  <span className="text-[#ffba38] font-bold">{activeStorm.dvorakTNumber}</span>
                </div>
              </div>
            )}

            {/* Toggle Advanced Telemetry */}
            <button
              id="btn-toggle-advanced"
              onClick={() => {
                soundFx.playClick();
                setShowAdvanced(!showAdvanced);
              }}
              className="w-full pt-1 text-[10px] text-[#8f9196] hover:text-[#00e5ff] flex items-center justify-center gap-1 transition-colors"
            >
              <span>{showAdvanced ? 'HIDE TELEMETRY SPEC' : 'EXPAND ADVANCED TELEMETRY'}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Forecast & Simulation Controls */}
      <div className="mb-4 space-y-2.5">
        {/* Prediction Button */}
        <button
          id="btnPredict"
          onClick={() => {
            if (!isPredicting) {
              soundFx.playClick();
              onRunPrediction();
            }
          }}
          disabled={isPredicting}
          className={`w-full py-2.5 px-4 flex items-center justify-center gap-2 border transition-all relative overflow-hidden font-mono text-[13px] font-bold tracking-wider uppercase cursor-pointer ${
            isPredicting
              ? 'border-[#ffba38] bg-[#1d1100] text-[#ffba38] pointer-events-none'
              : isPredicted
              ? 'border-[#44474c] text-[#8f9196] hover:border-[#ffba38] hover:text-[#ffba38] bg-[#0a1420]'
              : 'border-[#ffba38] text-[#ffba38] hover:bg-[#ffba38]/10 bg-[#0a1420]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#ffba38]" />
          <span>{isPredicted ? 'Re-Run 36h Prediction' : 'Run 36h Prediction'}</span>

          {/* Loading Indicator */}
          {isPredicting && (
            <div 
              id="predictLoader"
              className="absolute inset-0 bg-[#0a1420] flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 border-2 border-[#ffba38] border-t-transparent animate-spin"></div>
              <span className="text-[11px] text-[#ffba38] animate-pulse">ANALYZING TELEMETRY...</span>
            </div>
          )}
        </button>

        {/* Reveal Actual Track Button */}
        <button
          id="btnReveal"
          onClick={() => {
            soundFx.playClick();
            onRevealActual();
          }}
          disabled={!isPredicted || isActualRevealed}
          className={`w-full py-2.5 px-4 flex items-center justify-center gap-2 border transition-all font-mono text-[13px] font-bold tracking-wider uppercase ${
            !isPredicted
              ? 'opacity-40 border-[#2a343f] text-[#8f9196] cursor-not-allowed pointer-events-none'
              : isActualRevealed
              ? 'border-[#2a343f] text-[#8f9196] bg-[#0a1420] cursor-default'
              : 'border-[#4ade80] text-[#4ade80] hover:bg-[#4ade80]/10 bg-[#0a1420] cursor-pointer'
          }`}
        >
          <History className="w-4 h-4 text-[#4ade80]" />
          <span>{isActualRevealed ? 'Actual Track Verified' : 'Reveal Actual Track'}</span>
        </button>
      </div>

      {/* Accuracy Metrics Panel */}
      {isActualRevealed && (
        <div id="accuracyMetrics" className="mb-2 animate-fadeIn">
          <label className="block text-[11px] font-mono font-bold tracking-[0.08em] text-[#8f9196] mb-1.5 uppercase">
            VERIFICATION METRICS
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#1b1b1c] border border-[#2a343f] p-2.5 flex flex-col items-center justify-center">
              <span className="text-[10px] font-mono text-[#8f9196] mb-1">TRACK ERR</span>
              <span className="text-[16px] font-mono font-bold text-[#ffb4ab] flex items-baseline gap-1">
                <span id="errTrack">{activeStorm.metrics.trackErr}</span>
                <span className="text-[10px] text-[#8f9196] font-normal">km</span>
              </span>
            </div>
            <div className="bg-[#1b1b1c] border border-[#2a343f] p-2.5 flex flex-col items-center justify-center">
              <span className="text-[10px] font-mono text-[#8f9196] mb-1">INTENSITY ERR</span>
              <span className="text-[16px] font-mono font-bold text-[#ffba38] flex items-baseline gap-1">
                <span id="errIntens">
                  {activeStorm.metrics.intErr > 0 ? `+${activeStorm.metrics.intErr}` : activeStorm.metrics.intErr}
                </span>
                <span className="text-[10px] text-[#8f9196] font-normal">kt</span>
              </span>
            </div>
          </div>

          <div className="mt-2 p-2 bg-[#0a1420] border border-[#2a343f] text-[11px] font-mono text-[#c5c6cc] flex items-center justify-between">
            <span className="text-[#8f9196]">LEAD TIME BIAS</span>
            <span className="text-[#4ade80] font-semibold">{activeStorm.metrics.landfallTimeErrHours}h</span>
          </div>
        </div>
      )}

      {/* Advisory Summary Footer */}
      <div className="mt-auto pt-3 border-t border-[#2a343f]/60 text-[11px] font-sans text-[#8f9196] leading-relaxed">
        <p className="line-clamp-2">{activeStorm.summary}</p>
      </div>
    </aside>
  );
}
