import { X, Layers, TrendingUp, CheckCircle, ShieldAlert } from 'lucide-react';
import { CycloneData } from '../types';
import { soundFx } from '../utils/audio';

interface EnsembleModelDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  storm: CycloneData;
}

export function EnsembleModelDrawer({
  isOpen,
  onClose,
  storm
}: EnsembleModelDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn select-none font-mono">
      <div className="bg-[#131314] border border-[#2a343f] w-full max-w-2xl text-[#e4e2e3] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-[#2a343f] bg-[#0a1420]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#60a5fa]" />
            <h3 className="text-[13px] font-bold text-[#e4e2e3] uppercase tracking-wider">
              DYNAMICAL ENSEMBLE MODEL COMPARISON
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
        <div className="p-4 overflow-y-auto space-y-4 text-[12px]">
          <p className="text-[#8f9196] leading-relaxed">
            Multi-model consensus guidance synthesizing global deterministic and regional coupled hurricane models for{' '}
            <strong className="text-[#00e5ff]">{storm.name}</strong>.
          </p>

          {/* Model Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {storm.ensembleModels.map((model) => (
              <div 
                key={model.id}
                className="bg-[#0a1420] border p-3 flex flex-col justify-between"
                style={{ borderColor: `${model.color}50` }}
              >
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="font-bold text-[13px]" style={{ color: model.color }}>
                      {model.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-[#1b1b1c] text-[#bdc7d8] border border-[#44474c]">
                      {model.agency}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8f9196] space-y-1 mb-2">
                    <div>Projected Landfall: <span className="text-[#e4e2e3]">~24H to 30H</span></div>
                    <div>Peak Sustained Wind: <span className="text-[#e4e2e3]">95 - 110 kt</span></div>
                    <div>Track Cross-Track Bias: <span className="text-[#4ade80]">&plusmn; 18 km</span></div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#2a343f] flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: model.color }}></span>
                    <span className="text-[#8f9196]">Weight in Consensus</span>
                  </span>
                  <span className="font-bold text-[#e4e2e3]">25%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Consensus Confidence Index */}
          <div className="bg-[#1b1b1c] border border-[#2a343f] p-3 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-[#ffba38] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" />
                <span>ENSEMBLE SPREAD CONFIDENCE</span>
              </span>
              <span className="px-2 py-0.5 bg-[#4ade80]/10 text-[#4ade80] border border-[#4ade80]/40 text-[10px] font-bold">
                HIGH AGREEMENT (88%)
              </span>
            </div>
            <div className="w-full bg-[#0a1420] h-2 border border-[#2a343f] overflow-hidden">
              <div className="bg-[#00e5ff] h-full w-[88%]"></div>
            </div>
            <p className="text-[11px] text-[#8f9196] leading-relaxed pt-1">
              Low along-track and cross-track variance between ECMWF and GFS indicates high steering confidence dominated by the sub-tropical ridge over Myanmar and Central India.
            </p>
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
