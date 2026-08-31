import { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Disc,
  Radar,
  Crosshair,
  Target,
  CircleDot
} from 'lucide-react';
import { soundFx } from '../utils/audio';
import { CycloneData } from '../types';

interface TimelineNavProps {
  activeStorm: CycloneData;
  activeTimeStep: string;
  onSelectTimeStep: (step: string) => void;
  isPredicted: boolean;
  units: 'kt' | 'kmh';
}

const TIMELINE_STEPS = [
  { id: '0H', label: '0H', icon: CircleDot, desc: 'Current Observation' },
  { id: '12H', label: '12H', icon: Disc, desc: '+12H Forecast' },
  { id: '24H', label: '24H', icon: Radar, desc: '+24H Forecast' },
  { id: '36H', label: '36H', icon: Crosshair, desc: '+36H Landfall Approach' },
  { id: '48H', label: '48H', icon: Target, desc: '+48H Dissipation' }
];

export function TimelineNav({
  activeStorm,
  activeTimeStep,
  onSelectTimeStep,
  isPredicted,
  units
}: TimelineNavProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const currentIndex = TIMELINE_STEPS.findIndex((s) => s.id === activeTimeStep);
      const nextIndex = (currentIndex + 1) % TIMELINE_STEPS.length;
      onSelectTimeStep(TIMELINE_STEPS[nextIndex].id);
      soundFx.playRadarPing();
    }, 1800);

    return () => clearInterval(interval);
  }, [isPlaying, activeTimeStep, onSelectTimeStep]);

  const handleStepPrev = () => {
    soundFx.playClick();
    const currentIndex = TIMELINE_STEPS.findIndex((s) => s.id === activeTimeStep);
    const prevIndex = (currentIndex - 1 + TIMELINE_STEPS.length) % TIMELINE_STEPS.length;
    onSelectTimeStep(TIMELINE_STEPS[prevIndex].id);
  };

  const handleStepNext = () => {
    soundFx.playClick();
    const currentIndex = TIMELINE_STEPS.findIndex((s) => s.id === activeTimeStep);
    const nextIndex = (currentIndex + 1) % TIMELINE_STEPS.length;
    onSelectTimeStep(TIMELINE_STEPS[nextIndex].id);
  };

  const togglePlay = () => {
    soundFx.playClick();
    setIsPlaying(!isPlaying);
  };

  // Find info for current active step
  const currentStepData = 
    activeTimeStep === '0H'
      ? activeStorm.observedTrack.find((p) => p.timeStep === '0H')
      : activeStorm.predictedTrack.find((p) => p.timeStep === activeTimeStep);

  return (
    <nav 
      id="bottom-timeline-nav"
      className="bg-[#0e0e0f] border-t border-[#2a343f] w-full z-40 flex flex-col justify-center items-center h-16 shrink-0 select-none relative"
    >
      <div className="flex items-center justify-between h-full w-full max-w-5xl px-3 sm:px-6">
        {/* Playback Controls on Left */}
        <div className="flex items-center gap-1.5 shrink-0 pr-3 border-r border-[#2a343f]">
          <button
            id="btn-play-timeline"
            onClick={togglePlay}
            title={isPlaying ? 'Pause Simulation' : 'Play Timeline Track Simulation'}
            className={`h-8 w-8 flex items-center justify-center border transition-all ${
              isPlaying 
                ? 'bg-[#ffba38]/20 border-[#ffba38] text-[#ffba38]' 
                : 'bg-[#1b1b1c] border-[#44474c] text-[#e4e2e3] hover:border-[#ffba38] hover:text-[#ffba38]'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={handleStepPrev}
            title="Previous Step"
            className="h-8 w-7 flex items-center justify-center bg-[#1b1b1c] border border-[#44474c] text-[#8f9196] hover:text-[#e4e2e3] hover:border-[#bdc7d8] transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleStepNext}
            title="Next Step"
            className="h-8 w-7 flex items-center justify-center bg-[#1b1b1c] border border-[#44474c] text-[#8f9196] hover:text-[#e4e2e3] hover:border-[#bdc7d8] transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              setIsPlaying(false);
              onSelectTimeStep('0H');
            }}
            title="Reset to 0H Live"
            className="h-8 w-7 flex items-center justify-center bg-[#1b1b1c] border border-[#44474c] text-[#8f9196] hover:text-[#00e5ff] hover:border-[#00e5ff] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>

        {/* Timeline Track with Nodes (Exact match to HTML structure) */}
        <div className="flex-1 relative flex justify-between items-center h-full max-w-2xl px-2 sm:px-6">
          {/* Background Connecting Line */}
          <div className="absolute left-6 right-6 top-1/2 h-px bg-[#2a343f] -translate-y-1/2 z-0"></div>

          {TIMELINE_STEPS.map((step) => {
            const isActive = activeTimeStep === step.id;
            const Icon = step.icon;

            return (
              <button
                key={step.id}
                id={`timeline-step-${step.id}`}
                onClick={() => {
                  soundFx.playClick();
                  onSelectTimeStep(step.id);
                }}
                className={`relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 py-1.5 h-full transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1d1100] text-[#ffba38] border-t-2 border-[#ffba38] font-bold shadow-[0_-4px_12px_rgba(255,186,56,0.2)]'
                    : 'text-[#8f9196] hover:text-[#e4e2e3] hover:bg-[#1b1b1c]/60'
                }`}
              >
                <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-[#ffba38]' : 'text-[#8f9196]'}`} />
                <span className="text-[12px] font-mono tracking-wider">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Active Step Readout Badge */}
        {currentStepData && (
          <div className="hidden lg:flex items-center gap-3 pl-3 border-l border-[#2a343f] text-[11px] font-mono shrink-0">
            <div>
              <span className="text-[#8f9196]">WIND:</span>{' '}
              <span className="text-[#00e5ff] font-bold">
                {units === 'kt' ? `${currentStepData.windSpeedKt} kt` : `${currentStepData.windSpeedKmh} km/h`}
              </span>
            </div>
            <div className="w-px h-3.5 bg-[#2a343f]"></div>
            <div>
              <span className="text-[#8f9196]">PRES:</span>{' '}
              <span className="text-[#ffba38] font-bold">{currentStepData.pressureHpa} hPa</span>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
