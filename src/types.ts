export type CycloneCategory = 
  | 'Depression'
  | 'Deep Depression'
  | 'Cyclonic Storm'
  | 'Severe Cyclonic Storm'
  | 'Very Severe Cyclonic Storm'
  | 'Extremely Severe Cyclonic Storm'
  | 'Super Cyclonic Storm';

export interface TrackPoint {
  timeStep: string; // e.g., "-12H", "-6H", "0H", "12H", "24H", "36H", "48H", "72H"
  timestampUTC: string;
  lat: number;
  lng: number;
  windSpeedKt: number;
  windSpeedKmh: number;
  pressureHpa: number;
  category: CycloneCategory;
  gustKt: number;
  movement: string;
  quadrantRadii?: {
    r34?: [number, number, number, number]; // NE, SE, SW, NW (nautical miles)
    r50?: [number, number, number, number];
    r64?: [number, number, number, number];
  };
}

export interface EnsembleModel {
  id: string;
  name: string;
  agency: string;
  color: string;
  track: [number, number][]; // [lat, lng]
}

export interface RadarStation {
  id: string;
  name: string;
  location: [number, number];
  status: 'ONLINE' | 'ACTIVE_SWEEP' | 'CALIBRATING';
  frequency: string;
  rangeKm: number;
  windReading?: string;
  rainRate?: string;
}

export interface OceanBuoy {
  id: string;
  name: string;
  location: [number, number];
  sst: number; // Sea Surface Temp in °C
  waveHeightM: number;
  pressureHpa: number;
  windGustKt: number;
}

export interface CycloneData {
  id: string;
  code: string;
  name: string;
  basin: string;
  category: CycloneCategory;
  currentPos: [number, number];
  wind: number; // kt
  windKmh: number;
  pressure: number; // hPa
  movement: string;
  eyeDiameterKm: number;
  gustKt: number;
  stormSurgeM: number;
  dvorakTNumber: string;
  alertLevel: 'ADVISORY' | 'WARNING' | 'EMERGENCY';
  observedTrack: TrackPoint[];
  predictedTrack: TrackPoint[];
  actualTrack: TrackPoint[];
  uncertaintyCone: [number, number][]; // Polygon coordinates
  ensembleModels: EnsembleModel[];
  metrics: {
    trackErr: number; // km
    intErr: number; // kt
    landfallTimeErrHours: number;
    intensityBias: string;
  };
  summary: string;
}

export interface LayerVisibility {
  observedPath: boolean;
  predConsensus: boolean;
  actualVerification: boolean;
  ensembleModels: boolean;
  uncertaintyCone: boolean;
  windRadii: boolean;
  radarStations: boolean;
  oceanBuoys: boolean;
  satelliteOverlay: boolean;
}
