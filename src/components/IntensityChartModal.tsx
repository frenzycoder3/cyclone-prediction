import { useState } from 'react';
import { X, LineChart, Gauge, Wind, AlertCircle } from 'lucide-react';
import { CycloneData } from '../types';
import { soundFx } from '../utils/audio';

interface IntensityChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  storm: CycloneData;
  units: 'kt' | 'kmh';
}

export function IntensityChartModal({
  isOpen,
  onClose,
  storm,
  units
}: IntensityChartModalProps) {
  const [activeTab, setActiveTab] = useState<'wind' | 'pressure'>('wind');

  if (!isOpen) return null;

  // Combine observed, predicted and actual data points
  const timeLabels = ['-24H', '-12H', '0H', '12H', '24H', '36H', '48H'];

  // Data mapping
  const observedMap = new Map(storm.observedTrack.map((p) => [p.timeStep, p]));
  const predMap = new Map(storm.predictedTrack.map((p) => [p.timeStep, p]));
  const actualMap = new Map(storm.actualTrack.map((p) => [p.timeStep, p]));

  // Calculate SVG graph dimensions
  const width = 640;
  const height = 260;
  const padLeft = 55;
  const padRight = 30;
  const padTop = 30;
  const padBottom = 40;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  // Range for Wind (kt) or Pressure (hPa)
  const minVal = activeTab === 'wind' ? 0 : 900;
  const maxVal = activeTab === 'wind' ? 160 : 1020;

  const getY = (val: number) => {
    return padTop + chartH - ((val - minVal) / (maxVal - minVal)) * chartH;
  };

  const getX = (index: number) => {
    return padLeft + (index / (timeLabels.length - 1)) * chartW;
  };

  // Build SVG Path strings
  const buildPath = (dataMap: Map<string, any>, key: 'windSpeedKt' | 'pressureHpa') => {
    const points: [number, number][] = [];
    timeLabels.forEach((label, idx) => {
      const item = dataMap.get(label);
      if (item) {
        const val = item[key];
        points.push([getX(idx), getY(val)]);
      }
    });
    if (points.length < 2) return '';
    return points.reduce((acc, curr, idx) => {
      return idx === 0 ? `M ${curr[0]} ${curr[1]}` : `${acc} L ${curr[0]} ${curr[1]}`;
    }, '');
  };

  const obsPath = buildPath(observedMap, activeTab === 'wind' ? 'windSpeedKt' : 'pressureHpa');
  const predPath = buildPath(predMap, activeTab === 'wind' ? 'windSpeedKt' : 'pressureHpa');
  const actualPath = buildPath(actualMap, activeTab === 'wind' ? 'windSpeedKt' : 'pressureHpa');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn select-none font-mono">
      <div className="bg-[#131314] border border-[#2a343f] w-full max-w-2xl text-[#e4e2e3] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-[#2a343f] bg-[#0a1420]">
          <div className="flex items-center gap-2">
            <LineChart className="w-4 h-4 text-[#ffba38]" />
            <h3 className="text-[13px] font-bold text-[#e4e2e3] uppercase tracking-wider">
              INTENSITY & PRESSURE TELEMETRY CURVES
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

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-[#2a343f] pb-2 text-[12px]">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveTab('wind');
                }}
                className={`px-3 py-1.5 flex items-center gap-1.5 border transition-all ${
                  activeTab === 'wind'
                    ? 'border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff] font-bold'
                    : 'border-[#2a343f] text-[#8f9196] hover:text-[#e4e2e3]'
                }`}
              >
                <Wind className="w-3.5 h-3.5" />
                <span>WIND SPEED ({units === 'kt' ? 'KT' : 'KM/H'})</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveTab('pressure');
                }}
                className={`px-3 py-1.5 flex items-center gap-1.5 border transition-all ${
                  activeTab === 'pressure'
                    ? 'border-[#ffba38] bg-[#ffba38]/10 text-[#ffba38] font-bold'
                    : 'border-[#2a343f] text-[#8f9196] hover:text-[#e4e2e3]'
                }`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>CENTRAL PRESSURE (hPa)</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#00e5ff]"></span>
                <span className="text-[#8f9196]">Observed</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 border-t-2 border-dashed border-[#ffba38]"></span>
                <span className="text-[#8f9196]">Pred Consensus</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-[#4ade80]"></span>
                <span className="text-[#8f9196]">Actual Recon</span>
              </span>
            </div>
          </div>

          {/* SVG Graph Canvas */}
          <div className="bg-[#0a1420] border border-[#2a343f] p-2 relative">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
              {/* Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = padTop + chartH * ratio;
                const val = Math.round(maxVal - ratio * (maxVal - minVal));
                return (
                  <g key={ratio}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={width - padRight}
                      y2={y}
                      stroke="#2a343f"
                      strokeWidth="1"
                      strokeDasharray="2 4"
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 4}
                      fill="#8f9196"
                      fontSize="10"
                      textAnchor="end"
                      fontFamily="JetBrains Mono"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Time Step Lines */}
              {timeLabels.map((label, idx) => {
                const x = getX(idx);
                return (
                  <g key={label}>
                    <line
                      x1={x}
                      y1={padTop}
                      x2={x}
                      y2={height - padBottom}
                      stroke={label === '0H' ? '#00e5ff' : '#2a343f'}
                      strokeWidth={label === '0H' ? '1.5' : '1'}
                      strokeDasharray={label === '0H' ? '0' : '2 4'}
                    />
                    <text
                      x={x}
                      y={height - padBottom + 16}
                      fill={label === '0H' ? '#00e5ff' : '#8f9196'}
                      fontSize="11"
                      textAnchor="middle"
                      fontWeight={label === '0H' ? 'bold' : 'normal'}
                      fontFamily="JetBrains Mono"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Observed Line */}
              {obsPath && (
                <path
                  d={obsPath}
                  fill="none"
                  stroke="#00e5ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}

              {/* Predicted Line */}
              {predPath && (
                <path
                  d={predPath}
                  fill="none"
                  stroke="#ffba38"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
              )}

              {/* Actual Verification Line */}
              {actualPath && (
                <path
                  d={actualPath}
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* Observed Nodes */}
              {timeLabels.map((label, idx) => {
                const item = observedMap.get(label);
                if (!item) return null;
                const val = activeTab === 'wind' ? item.windSpeedKt : item.pressureHpa;
                return (
                  <circle
                    key={`obs-${label}`}
                    cx={getX(idx)}
                    cy={getY(val)}
                    r="4.5"
                    fill="#00e5ff"
                    stroke="#0a1420"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Pred Nodes */}
              {timeLabels.map((label, idx) => {
                const item = predMap.get(label);
                if (!item || label === '0H') return null;
                const val = activeTab === 'wind' ? item.windSpeedKt : item.pressureHpa;
                return (
                  <circle
                    key={`pred-${label}`}
                    cx={getX(idx)}
                    cy={getY(val)}
                    r="4"
                    fill="#ffba38"
                    stroke="#1d1100"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Actual Nodes */}
              {timeLabels.map((label, idx) => {
                const item = actualMap.get(label);
                if (!item || label === '0H') return null;
                const val = activeTab === 'wind' ? item.windSpeedKt : item.pressureHpa;
                return (
                  <circle
                    key={`act-${label}`}
                    cx={getX(idx)}
                    cy={getY(val)}
                    r="4"
                    fill="#4ade80"
                    stroke="#0a1420"
                    strokeWidth="1.5"
                  />
                );
              })}
            </svg>
          </div>

          {/* Forecast Analysis Note */}
          <div className="p-3 bg-[#1b1b1c] border border-[#2a343f] text-[11px] text-[#c5c6cc] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#ffba38] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#e4e2e3]">FORECAST RECONNAISSANCE SUMMARY:</strong> Peak intensity is projected at <strong>24H</strong> with maximum sustained winds of <strong>{storm.predictedTrack[2]?.windSpeedKt || 100} kt</strong> (Central pressure {storm.predictedTrack[2]?.pressureHpa || 956} hPa) prior to coastal interaction.
            </div>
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
