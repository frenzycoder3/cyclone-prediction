import { useState } from 'react';
import { mockCyclones } from './data/mockCyclones';
import { LayerVisibility } from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CycloneMap } from './components/CycloneMap';
import { TimelineNav } from './components/TimelineNav';
import { IntensityChartModal } from './components/IntensityChartModal';
import { TelemetryLogModal } from './components/TelemetryLogModal';
import { EnsembleModelDrawer } from './components/EnsembleModelDrawer';
import { StationInfoModal } from './components/StationInfoModal';
import { soundFx } from './utils/audio';

export default function App() {
  const [selectedStormKey, setSelectedStormKey] = useState<string>('varuna');
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [isPredicted, setIsPredicted] = useState<boolean>(false);
  const [isActualRevealed, setIsActualRevealed] = useState<boolean>(false);
  const [activeTimeStep, setActiveTimeStep] = useState<string>('0H');
  const [units, setUnits] = useState<'kt' | 'kmh'>('kt');

  // Layer visibility state
  const [layers, setLayers] = useState<LayerVisibility>({
    observedPath: true,
    predConsensus: true,
    actualVerification: true,
    ensembleModels: true,
    uncertaintyCone: true,
    windRadii: true,
    radarStations: true,
    oceanBuoys: true,
    satelliteOverlay: true
  });

  // Modal Dialog States
  const [isLogsOpen, setIsLogsOpen] = useState<boolean>(false);
  const [isChartsOpen, setIsChartsOpen] = useState<boolean>(false);
  const [isEnsemblesOpen, setIsEnsemblesOpen] = useState<boolean>(false);
  const [isStationInfoOpen, setIsStationInfoOpen] = useState<boolean>(false);

  const activeStorm = mockCyclones[selectedStormKey] || mockCyclones.varuna;

  // Handle Storm Selection
  const handleSelectStorm = (key: string) => {
    setSelectedStormKey(key);
    setIsPredicted(false);
    setIsActualRevealed(false);
    setIsPredicting(false);
    setActiveTimeStep('0H');
  };

  // Handle Run 36H Prediction
  const handleRunPrediction = () => {
    setIsPredicting(true);
    soundFx.playRadarPing();

    setTimeout(() => {
      setIsPredicting(false);
      setIsPredicted(true);
      soundFx.playAlert();
    }, 1500);
  };

  // Handle Reveal Actual Track
  const handleRevealActual = () => {
    setIsActualRevealed(true);
    soundFx.playAlert();
  };

  // Handle Layer Toggle
  const handleToggleLayer = (layerKey: keyof LayerVisibility) => {
    setLayers((prev) => ({
      ...prev,
      [layerKey]: !prev[layerKey]
    }));
  };

  return (
    <div className="bg-[#0a1420] text-[#e4e2e3] h-screen w-screen flex flex-col font-sans overflow-hidden select-none">
      {/* Top Application Bar */}
      <Header
        activeStorm={activeStorm}
        onOpenLogs={() => setIsLogsOpen(true)}
        onOpenCharts={() => setIsChartsOpen(true)}
        onOpenEnsembles={() => setIsEnsemblesOpen(true)}
        onOpenStationInfo={() => setIsStationInfoOpen(true)}
        units={units}
        onToggleUnits={() => setUnits(units === 'kt' ? 'kmh' : 'kt')}
      />

      {/* Main Tactical Working Area (Sidebar + Map) */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Operational Control Sidebar */}
        <Sidebar
          cyclones={mockCyclones}
          selectedStormKey={selectedStormKey}
          onSelectStorm={handleSelectStorm}
          onRunPrediction={handleRunPrediction}
          onRevealActual={handleRevealActual}
          isPredicting={isPredicting}
          isPredicted={isPredicted}
          isActualRevealed={isActualRevealed}
          units={units}
        />

        {/* Map Viewport Area */}
        <CycloneMap
          activeStorm={activeStorm}
          isPredicted={isPredicted}
          isActualRevealed={isActualRevealed}
          activeTimeStep={activeTimeStep}
          units={units}
          layers={layers}
          onToggleLayer={handleToggleLayer}
        />
      </div>

      {/* Bottom Timeline Bar */}
      <TimelineNav
        activeStorm={activeStorm}
        activeTimeStep={activeTimeStep}
        onSelectTimeStep={(step) => setActiveTimeStep(step)}
        isPredicted={isPredicted}
        units={units}
      />

      {/* Modals & Slide-overs */}
      <IntensityChartModal
        isOpen={isChartsOpen}
        onClose={() => setIsChartsOpen(false)}
        storm={activeStorm}
        units={units}
      />

      <TelemetryLogModal
        isOpen={isLogsOpen}
        onClose={() => setIsLogsOpen(false)}
        storm={activeStorm}
      />

      <EnsembleModelDrawer
        isOpen={isEnsemblesOpen}
        onClose={() => setIsEnsemblesOpen(false)}
        storm={activeStorm}
      />

      <StationInfoModal
        isOpen={isStationInfoOpen}
        onClose={() => setIsStationInfoOpen(false)}
      />
    </div>
  );
}
