import { useState, useEffect } from 'react';
import { 
  Radio, 
  Database, 
  Clock, 
  User, 
  Volume2, 
  VolumeX, 
  LineChart, 
  Layers,
  Compass,
  AlertTriangle
} from 'lucide-react';
import { soundFx } from '../utils/audio';
import { CycloneData } from '../types';

interface HeaderProps {
  activeStorm: CycloneData;
  onOpenLogs: () => void;
  onOpenCharts: () => void;
  onOpenEnsembles: () => void;
  onOpenStationInfo: () => void;
  units: 'kt' | 'kmh';
  onToggleUnits: () => void;
}

export function Header({
  activeStorm,
  onOpenLogs,
  onOpenCharts,
  onOpenEnsembles,
  onOpenStationInfo,
  units,
  onToggleUnits
}: HeaderProps) {
  const [utcTime, setUtcTime] = useState<string>('');
  const [soundActive, setSoundActive] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, '0');
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      const seconds = String(now.getUTCSeconds()).padStart(2, '0');
      setUtcTime(`${hours}:${minutes}:${seconds}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSoundToggle = () => {
    const next = soundFx.toggleSound();
    setSoundActive(next);
    if (next) soundFx.playClick();
  };

  return (
    <header className="bg-[#131314] border-b border-[#2a343f] flex justify-between items-center h-12 w-full px-4 sm:px-6 z-50 shrink-0 select-none">
      {/* Brand & System */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 bg-[#0a1420] border border-[#00e5ff]/40 flex items-center justify-center text-[#00e5ff] relative">
          <Compass className="w-4 h-4 animate-[spin_8s_linear_infinite]" />
          <div className="absolute w-1.5 h-1.5 bg-[#00e5ff] rounded-full"></div>
        </div>
        <div className="flex items-baseline gap-2">
          <h1 className="text-[17px] font-sans font-bold text-[#e4e2e3] tracking-tighter uppercase">
            CYCLONE TRACK
          </h1>
          <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 bg-[#1b1b1c] border border-[#44474c] text-[#bdc7d8] uppercase">
            MET-OPS v4.2
          </span>
        </div>

        {/* Active Alert Flag */}
        {activeStorm.alertLevel === 'EMERGENCY' && (
          <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 bg-[#93000a]/30 border border-[#ffb4ab]/40 text-[#ffb4ab] text-[11px] font-mono animate-pulse ml-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>CRITICAL ALERT</span>
          </div>
        )}
      </div>

      {/* Center live telemetry status */}
      <div className="hidden md:flex items-center gap-3 font-mono text-[12px]">
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#0a1420] border border-[#2a343f]">
          <span className="w-2 h-2 bg-[#00e5ff] rounded-full animate-ping"></span>
          <span className="text-[#00e5ff] font-semibold">SATLINK-9B</span>
          <span className="text-[#8f9196] text-[10px]">| DUAL-POL 5.4GHz</span>
        </div>
      </div>

      {/* Right Controls & Utilities */}
      <div className="flex items-center gap-2 sm:gap-3 text-[#c5c6cc]">
        {/* Unit Toggle */}
        <button
          id="btn-unit-toggle"
          onClick={() => {
            soundFx.playClick();
            onToggleUnits();
          }}
          title="Toggle Wind Units (kt / km/h)"
          className="h-7 px-2 bg-[#1b1b1c] border border-[#44474c] hover:border-[#00e5ff] text-[11px] font-mono text-[#e4e2e3] hover:text-[#00e5ff] transition-colors"
        >
          {units === 'kt' ? 'KT / HPA' : 'KM/H / HPA'}
        </button>

        {/* Intensity Graphs */}
        <button
          id="btn-open-charts"
          onClick={() => {
            soundFx.playClick();
            onOpenCharts();
          }}
          title="Intensity & Pressure Forecast Curves"
          className="h-7 px-2 bg-[#1b1b1c] border border-[#44474c] hover:border-[#ffba38] hover:text-[#ffba38] text-[#c5c6cc] transition-colors flex items-center gap-1 text-[11px] font-mono"
        >
          <LineChart className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">CURVES</span>
        </button>

        {/* Ensemble Drawer */}
        <button
          id="btn-open-ensembles"
          onClick={() => {
            soundFx.playClick();
            onOpenEnsembles();
          }}
          title="Multi-Model Ensemble Analysis (ECMWF, GFS, IMD, UKMET)"
          className="h-7 px-2 bg-[#1b1b1c] border border-[#44474c] hover:border-[#60a5fa] hover:text-[#60a5fa] text-[#c5c6cc] transition-colors flex items-center gap-1 text-[11px] font-mono"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">ENSEMBLES</span>
        </button>

        {/* Sound Toggle */}
        <button
          id="btn-sound-toggle"
          onClick={handleSoundToggle}
          title={soundActive ? "Mute Tactical Audio" : "Enable Tactical Audio"}
          className={`h-7 w-7 flex items-center justify-center border transition-colors ${
            soundActive 
              ? 'bg-[#00e5ff]/10 border-[#00e5ff] text-[#00e5ff]' 
              : 'bg-[#1b1b1c] border-[#44474c] text-[#8f9196] hover:text-[#e4e2e3]'
          }`}
        >
          {soundActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* Telemetry Database Logs */}
        <button 
          id="btn-open-database"
          onClick={() => {
            soundFx.playClick();
            onOpenLogs();
          }}
          className="h-7 w-7 flex items-center justify-center bg-[#1b1b1c] border border-[#44474c] hover:border-[#00e5ff] hover:text-[#00e5ff] text-[#c5c6cc] transition-colors" 
          title="Storm Telemetry Logs & Bulletins"
        >
          <Database className="w-3.5 h-3.5" />
        </button>

        {/* Ops Clock / Schedule info */}
        <button 
          id="btn-open-station"
          onClick={() => {
            soundFx.playClick();
            onOpenStationInfo();
          }}
          className="h-7 px-2 flex items-center gap-1 bg-[#1b1b1c] border border-[#44474c] hover:border-[#00e5ff] hover:text-[#00e5ff] text-[#c5c6cc] transition-colors text-[11px] font-mono" 
          title="Operations Station Info"
        >
          <Clock className="w-3.5 h-3.5 text-[#00e5ff]" />
          <span className="font-bold">{utcTime || '14:22:05'}</span>
        </button>

        <div className="w-px h-5 bg-[#2a343f] mx-0.5"></div>

        {/* User / Station Operator */}
        <div 
          onClick={onOpenStationInfo}
          className="w-7 h-7 bg-[#1f1f20] border border-[#44474c] flex items-center justify-center cursor-pointer hover:border-[#00e5ff] text-[#bdc7d8] hover:text-[#00e5ff] transition-colors"
          title="Chief Meteorological Officer: CMO-01"
        >
          <User className="w-3.5 h-3.5" />
        </div>
      </div>
    </header>
  );
}
