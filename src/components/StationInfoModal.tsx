import { X, ShieldCheck, Radio, Satellite, Server, Cpu, HardDrive } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface StationInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StationInfoModal({ isOpen, onClose }: StationInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn select-none font-mono">
      <div className="bg-[#131314] border border-[#2a343f] w-full max-w-xl text-[#e4e2e3] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-[#2a343f] bg-[#0a1420]">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#00e5ff]" />
            <h3 className="text-[13px] font-bold text-[#e4e2e3] uppercase tracking-wider">
              OPERATIONS CENTER SPECIFICATION [OPS_CTR_01]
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
        <div className="p-4 space-y-3 text-[12px]">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#0a1420] border border-[#2a343f] p-3">
              <div className="text-[10px] text-[#8f9196] mb-1 flex items-center gap-1">
                <Satellite className="w-3 h-3 text-[#00e5ff]" />
                <span>PRIMARY SATELITTE FEED</span>
              </div>
              <div className="font-bold text-[#00e5ff]">INSAT-3DR / METEOSAT-9</div>
              <div className="text-[11px] text-[#bdc7d8] mt-1">Rapid Scan (15-min Rapid Cycle IR & Water Vapor)</div>
            </div>

            <div className="bg-[#0a1420] border border-[#2a343f] p-3">
              <div className="text-[10px] text-[#8f9196] mb-1 flex items-center gap-1">
                <Server className="w-3 h-3 text-[#4ade80]" />
                <span>SUPERCOMPUTING CLUSTER</span>
              </div>
              <div className="font-bold text-[#4ade80]">PARAM-ANANTA HPC</div>
              <div className="text-[11px] text-[#bdc7d8] mt-1">HWRF Numerical Core (1.5 km resolution)</div>
            </div>
          </div>

          <div className="bg-[#1b1b1c] border border-[#2a343f] p-3 space-y-2">
            <div className="text-[11px] font-bold text-[#e4e2e3]">SYSTEM TELEMETRY CHANNELS</div>
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div className="p-1.5 bg-[#0a1420] border border-[#2a343f] text-center">
                <div className="text-[#8f9196] text-[10px]">RADAR SWEEP</div>
                <div className="text-[#4ade80] font-bold">ONLINE</div>
              </div>
              <div className="p-1.5 bg-[#0a1420] border border-[#2a343f] text-center">
                <div className="text-[#8f9196] text-[10px]">BUOY TELEMETRY</div>
                <div className="text-[#4ade80] font-bold">ACTIVE (4/4)</div>
              </div>
              <div className="p-1.5 bg-[#0a1420] border border-[#2a343f] text-center">
                <div className="text-[#8f9196] text-[10px]">DROPSONDE INGEST</div>
                <div className="text-[#00e5ff] font-bold">STANDBY</div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-[#0a1420] border border-[#2a343f] text-[11px] text-[#8f9196] leading-relaxed">
            Authorized for tropical cyclone operational monitoring, numerical prediction integration, storm surge modeling, and emergency evacuation advisory generation.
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
