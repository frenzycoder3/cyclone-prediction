import { useState } from 'react';
import { X, Database, FileText, Download, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CycloneData } from '../types';
import { soundFx } from '../utils/audio';

interface TelemetryLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  storm: CycloneData;
}

export function TelemetryLogModal({
  isOpen,
  onClose,
  storm
}: TelemetryLogModalProps) {
  const [viewMode, setViewMode] = useState<'table' | 'bulletin'>('table');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const bulletinText = `METEOROLOGICAL OPERATIONS CENTER // TROPICAL CYCLONE ADVISORY BULLETIN #14
ISSUED: 2026-08-31 14:00 UTC
STATION: OPS_CTR_01 (RSMC / NIO)
SYSTEM: ${storm.name} (${storm.code})
BASIN: ${storm.basin}
INTENSITY CATEGORY: ${storm.category.toUpperCase()}

1. PRESENT POSITION:
   LATITUDE: ${storm.currentPos[0].toFixed(1)}°N
   LONGITUDE: ${storm.currentPos[1].toFixed(1)}°E
   ESTIMATED CENTRAL PRESSURE: ${storm.pressure} hPa (mb)
   MAXIMUM SUSTAINED 10-MIN SURFACE WIND: ${storm.wind} KNOTS (GUSTS TO ${storm.gustKt} KNOTS)
   CURRENT MOVEMENT: ${storm.movement}

2. SATELLITE & RADAR TELEMETRY:
   DVORAK CURRENT INTENSITY (C.I.): ${storm.dvorakTNumber}
   EYE PATTERN: ${storm.eyeDiameterKm > 0 ? `Well-defined, diameter ${storm.eyeDiameterKm} km` : 'Ragged convective core'}
   CENTRAL DENSE OVERCAST (CDO): Symmetric deep convection, cloud top temperature -82°C
   DOPPLER VELOCITY AZIMUTH DISPLAY (VAD): Inbound radial wind max 88 kt at 900m altitude

3. FORECAST TRACK & INTENSITY SUMMARY:
   +12H: ${storm.predictedTrack[1]?.lat}°N, ${storm.predictedTrack[1]?.lng}°E | Wind: ${storm.predictedTrack[1]?.windSpeedKt} kt | ${storm.predictedTrack[1]?.category}
   +24H: ${storm.predictedTrack[2]?.lat}°N, ${storm.predictedTrack[2]?.lng}°E | Wind: ${storm.predictedTrack[2]?.windSpeedKt} kt | ${storm.predictedTrack[2]?.category}
   +36H: ${storm.predictedTrack[3]?.lat}°N, ${storm.predictedTrack[3]?.lng}°E | Wind: ${storm.predictedTrack[3]?.windSpeedKt} kt | ${storm.predictedTrack[3]?.category}
   +48H: ${storm.predictedTrack[4]?.lat}°N, ${storm.predictedTrack[4]?.lng}°E | Wind: ${storm.predictedTrack[4]?.windSpeedKt} kt | ${storm.predictedTrack[4]?.category}

4. HAZARDS:
   STORM SURGE: ${storm.stormSurgeM} meters above astronomical tide in low-lying coastal regions.
   SEA CONDITION: Phenomenal (significant wave height 6.0 - 9.5m within 100km radius).
   
AUTONOMOUS VERIFICATION HASH: 0x8F9C...22B1 [CONFIRMED]`;

  const handleCopy = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(bulletinText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn select-none font-mono">
      <div className="bg-[#131314] border border-[#2a343f] w-full max-w-3xl text-[#e4e2e3] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-[#2a343f] bg-[#0a1420]">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#00e5ff]" />
            <h3 className="text-[13px] font-bold text-[#e4e2e3] uppercase tracking-wider">
              TELEMETRY LOGS & ADVISORY BULLETINS [{storm.code}]
            </h3>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="text-[#8f9196] hover:text-[#e4e2e3] p-1 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Toggle */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#1b1b1c] border-b border-[#2a343f] text-[12px]">
          <div className="flex gap-2">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('table');
              }}
              className={`px-3 py-1 flex items-center gap-1.5 border transition-all ${
                viewMode === 'table'
                  ? 'border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff] font-bold'
                  : 'border-[#2a343f] text-[#8f9196] hover:text-[#e4e2e3]'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>WAYPOINT TELEMETRY FIXES</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('bulletin');
              }}
              className={`px-3 py-1 flex items-center gap-1.5 border transition-all ${
                viewMode === 'bulletin'
                  ? 'border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff] font-bold'
                  : 'border-[#2a343f] text-[#8f9196] hover:text-[#e4e2e3]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>OFFICIAL MET BULLETIN</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-[#0a1420] border border-[#2a343f] hover:border-[#00e5ff] text-[#e4e2e3] hover:text-[#00e5ff] transition-colors"
          >
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-[#4ade80]" /> : <Download className="w-3.5 h-3.5" />}
            <span>{copied ? 'COPIED TO CLIPBOARD' : 'EXPORT BULLETIN'}</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {viewMode === 'table' ? (
            <div className="border border-[#2a343f] overflow-x-auto">
              <table className="w-full text-left text-[12px] border-collapse">
                <thead>
                  <tr className="bg-[#0a1420] text-[#8f9196] border-b border-[#2a343f]">
                    <th className="p-2.5">STEP</th>
                    <th className="p-2.5">TIME (UTC)</th>
                    <th className="p-2.5">COORDINATES</th>
                    <th className="p-2.5">WIND (KT)</th>
                    <th className="p-2.5">PRESSURE</th>
                    <th className="p-2.5">CATEGORY</th>
                    <th className="p-2.5">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a343f]">
                  {storm.observedTrack.map((row) => (
                    <tr key={row.timeStep} className="hover:bg-[#1b1b1c]/80 bg-[#131314]">
                      <td className="p-2.5 text-[#00e5ff] font-bold">{row.timeStep}</td>
                      <td className="p-2.5 text-[#c5c6cc]">{row.timestampUTC}</td>
                      <td className="p-2.5 font-semibold text-[#e4e2e3]">{row.lat.toFixed(1)}°N, {row.lng.toFixed(1)}°E</td>
                      <td className="p-2.5 text-[#00e5ff] font-bold">{row.windSpeedKt} kt</td>
                      <td className="p-2.5 text-[#ffba38]">{row.pressureHpa} hPa</td>
                      <td className="p-2.5 text-[#bdc7d8]">{row.category}</td>
                      <td className="p-2.5">
                        <span className="px-1.5 py-0.5 text-[10px] bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/40">
                          OBSERVED
                        </span>
                      </td>
                    </tr>
                  ))}
                  {storm.predictedTrack.slice(1).map((row) => (
                    <tr key={row.timeStep} className="hover:bg-[#1b1b1c]/80 bg-[#0a1420]/50">
                      <td className="p-2.5 text-[#ffba38] font-bold">{row.timeStep}</td>
                      <td className="p-2.5 text-[#8f9196]">{row.timestampUTC}</td>
                      <td className="p-2.5 text-[#e4e2e3]">{row.lat.toFixed(1)}°N, {row.lng.toFixed(1)}°E</td>
                      <td className="p-2.5 text-[#ffba38] font-bold">{row.windSpeedKt} kt</td>
                      <td className="p-2.5 text-[#ffba38]">{row.pressureHpa} hPa</td>
                      <td className="p-2.5 text-[#8f9196]">{row.category}</td>
                      <td className="p-2.5">
                        <span className="px-1.5 py-0.5 text-[10px] bg-[#ffba38]/10 text-[#ffba38] border border-[#ffba38]/40">
                          PROJECTED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-[#0a1420] border border-[#2a343f] p-4 text-[12px] text-[#00e5ff] font-mono leading-relaxed whitespace-pre-wrap selection:bg-[#00e5ff] selection:text-[#0a1420]">
              {bulletinText}
            </div>
          )}

          {/* Verification Badge */}
          <div className="p-3 bg-[#0a1420] border border-[#2a343f] flex items-center justify-between text-[11px] text-[#8f9196]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
              <span>Official Global Telecommunication System (WMO GTS) Data Feed</span>
            </div>
            <span className="text-[#00e5ff]">CALIBRATED VIA DWR-PARADIP</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-[#0a1420] border-t border-[#2a343f] flex justify-end">
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="px-4 py-1.5 bg-[#1b1b1c] border border-[#44474c] hover:border-[#00e5ff] text-[#e4e2e3] hover:text-[#00e5ff] text-[12px] transition-colors"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
