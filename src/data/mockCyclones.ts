import { CycloneData, RadarStation, OceanBuoy } from '../types';

export const mockCyclones: Record<string, CycloneData> = {
  varuna: {
    id: 'varuna',
    code: 'IO-04',
    name: 'CYCLONE VARUNA',
    basin: 'Bay of Bengal (North Indian Ocean)',
    category: 'Severe Cyclonic Storm',
    currentPos: [15.2, 87.5],
    wind: 85,
    windKmh: 157,
    pressure: 972,
    movement: 'NW @ 12kt',
    eyeDiameterKm: 32,
    gustKt: 105,
    stormSurgeM: 2.8,
    dvorakTNumber: 'T4.5',
    alertLevel: 'WARNING',
    summary: 'Severe cyclonic storm Varuna has intensified over west-central Bay of Bengal. Moving northwestward towards Odisha/Andhra coast with maximum sustained winds of 85 knots.',
    observedTrack: [
      {
        timeStep: '-24H',
        timestampUTC: '2026-08-30 14:00',
        lat: 11.0,
        lng: 90.5,
        windSpeedKt: 40,
        windSpeedKmh: 74,
        pressureHpa: 996,
        category: 'Cyclonic Storm',
        gustKt: 55,
        movement: 'NW @ 10kt'
      },
      {
        timeStep: '-12H',
        timestampUTC: '2026-08-31 02:00',
        lat: 13.1,
        lng: 89.0,
        windSpeedKt: 65,
        windSpeedKmh: 120,
        pressureHpa: 984,
        category: 'Severe Cyclonic Storm',
        gustKt: 80,
        movement: 'NW @ 11kt'
      },
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 15.2,
        lng: 87.5,
        windSpeedKt: 85,
        windSpeedKmh: 157,
        pressureHpa: 972,
        category: 'Severe Cyclonic Storm',
        gustKt: 105,
        movement: 'NW @ 12kt',
        quadrantRadii: {
          r34: [120, 110, 90, 100],
          r50: [60, 55, 45, 50],
          r64: [30, 25, 20, 25]
        }
      }
    ],
    predictedTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 15.2,
        lng: 87.5,
        windSpeedKt: 85,
        windSpeedKmh: 157,
        pressureHpa: 972,
        category: 'Severe Cyclonic Storm',
        gustKt: 105,
        movement: 'NW @ 12kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 17.5,
        lng: 86.2,
        windSpeedKt: 95,
        windSpeedKmh: 176,
        pressureHpa: 964,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 115,
        movement: 'NW @ 13kt',
        quadrantRadii: {
          r34: [140, 130, 100, 110],
          r50: [75, 70, 55, 60],
          r64: [40, 35, 25, 30]
        }
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 19.8,
        lng: 85.0,
        windSpeedKt: 100,
        windSpeedKmh: 185,
        pressureHpa: 956,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 125,
        movement: 'NNW @ 14kt',
        quadrantRadii: {
          r34: [160, 140, 110, 130],
          r50: [85, 80, 60, 70],
          r64: [45, 40, 30, 35]
        }
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 21.4,
        lng: 84.1,
        windSpeedKt: 75,
        windSpeedKmh: 139,
        pressureHpa: 978,
        category: 'Severe Cyclonic Storm',
        gustKt: 95,
        movement: 'N @ 10kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 22.8,
        lng: 83.8,
        windSpeedKt: 45,
        windSpeedKmh: 83,
        pressureHpa: 992,
        category: 'Cyclonic Storm',
        gustKt: 60,
        movement: 'NNE @ 8kt'
      }
    ],
    actualTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 15.2,
        lng: 87.5,
        windSpeedKt: 85,
        windSpeedKmh: 157,
        pressureHpa: 972,
        category: 'Severe Cyclonic Storm',
        gustKt: 105,
        movement: 'NW @ 12kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 17.8,
        lng: 86.8,
        windSpeedKt: 90,
        windSpeedKmh: 167,
        pressureHpa: 968,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 110,
        movement: 'NNW @ 14kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 20.5,
        lng: 85.9,
        windSpeedKt: 95,
        windSpeedKmh: 176,
        pressureHpa: 962,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 120,
        movement: 'NNW @ 15kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 22.1,
        lng: 85.2,
        windSpeedKt: 70,
        windSpeedKmh: 130,
        pressureHpa: 980,
        category: 'Severe Cyclonic Storm',
        gustKt: 90,
        movement: 'N @ 12kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 23.4,
        lng: 84.9,
        windSpeedKt: 40,
        windSpeedKmh: 74,
        pressureHpa: 995,
        category: 'Cyclonic Storm',
        gustKt: 55,
        movement: 'NNE @ 9kt'
      }
    ],
    uncertaintyCone: [
      [15.2, 87.5],
      [17.0, 85.2],
      [19.2, 83.6],
      [21.8, 82.5],
      [23.2, 82.2],
      [23.4, 85.8],
      [22.2, 86.5],
      [20.4, 87.2],
      [18.2, 87.8],
      [15.2, 87.5]
    ],
    ensembleModels: [
      {
        id: 'ecmwf',
        name: 'ECMWF IFS',
        agency: 'European Centre',
        color: '#60a5fa',
        track: [[15.2, 87.5], [17.6, 86.4], [20.1, 85.3], [21.8, 84.5], [23.1, 84.2]]
      },
      {
        id: 'gfs',
        name: 'NCEP GFS',
        agency: 'NOAA / USA',
        color: '#f43f5e',
        track: [[15.2, 87.5], [17.3, 85.9], [19.4, 84.5], [21.0, 83.7], [22.5, 83.2]]
      },
      {
        id: 'imd',
        name: 'IMD HWRF',
        agency: 'India Met Dept',
        color: '#eab308',
        track: [[15.2, 87.5], [17.5, 86.2], [19.8, 85.0], [21.4, 84.1], [22.8, 83.8]]
      },
      {
        id: 'ukmet',
        name: 'UKMET Global',
        agency: 'UK Met Office',
        color: '#a855f7',
        track: [[15.2, 87.5], [17.8, 86.6], [20.4, 85.8], [22.2, 85.1], [23.5, 84.8]]
      }
    ],
    metrics: {
      trackErr: 42,
      intErr: 5,
      landfallTimeErrHours: -2.5,
      intensityBias: 'Underestimated Landfall Speed'
    }
  },

  aarav: {
    id: 'aarav',
    code: 'IO-05',
    name: 'CYCLONE AARAV',
    basin: 'Arabian Sea (North Indian Ocean)',
    category: 'Very Severe Cyclonic Storm',
    currentPos: [12.5, 65.2],
    wind: 105,
    windKmh: 194,
    pressure: 960,
    movement: 'WNW @ 8kt',
    eyeDiameterKm: 26,
    gustKt: 130,
    stormSurgeM: 3.5,
    dvorakTNumber: 'T5.5',
    alertLevel: 'EMERGENCY',
    summary: 'Very Severe Cyclonic Storm Aarav continues rapid intensification over east-central Arabian Sea, steering west-northwestward with peak gusts up to 130 kt.',
    observedTrack: [
      {
        timeStep: '-24H',
        timestampUTC: '2026-08-30 14:00',
        lat: 9.5,
        lng: 69.0,
        windSpeedKt: 55,
        windSpeedKmh: 102,
        pressureHpa: 988,
        category: 'Cyclonic Storm',
        gustKt: 70,
        movement: 'WNW @ 10kt'
      },
      {
        timeStep: '-12H',
        timestampUTC: '2026-08-31 02:00',
        lat: 11.0,
        lng: 67.1,
        windSpeedKt: 80,
        windSpeedKmh: 148,
        pressureHpa: 974,
        category: 'Severe Cyclonic Storm',
        gustKt: 100,
        movement: 'WNW @ 9kt'
      },
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 12.5,
        lng: 65.2,
        windSpeedKt: 105,
        windSpeedKmh: 194,
        pressureHpa: 960,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 130,
        movement: 'WNW @ 8kt',
        quadrantRadii: {
          r34: [150, 140, 120, 130],
          r50: [80, 75, 65, 70],
          r64: [45, 40, 35, 40]
        }
      }
    ],
    predictedTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 12.5,
        lng: 65.2,
        windSpeedKt: 105,
        windSpeedKmh: 194,
        pressureHpa: 960,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 130,
        movement: 'WNW @ 8kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 14.0,
        lng: 62.5,
        windSpeedKt: 115,
        windSpeedKmh: 213,
        pressureHpa: 950,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 140,
        movement: 'WNW @ 9kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 15.5,
        lng: 59.8,
        windSpeedKt: 110,
        windSpeedKmh: 204,
        pressureHpa: 954,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 135,
        movement: 'NW @ 10kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 17.2,
        lng: 57.5,
        windSpeedKt: 90,
        windSpeedKmh: 167,
        pressureHpa: 968,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 110,
        movement: 'NW @ 10kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 19.0,
        lng: 56.0,
        windSpeedKt: 65,
        windSpeedKmh: 120,
        pressureHpa: 984,
        category: 'Severe Cyclonic Storm',
        gustKt: 80,
        movement: 'NNW @ 8kt'
      }
    ],
    actualTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 12.5,
        lng: 65.2,
        windSpeedKt: 105,
        windSpeedKmh: 194,
        pressureHpa: 960,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 130,
        movement: 'WNW @ 8kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 13.8,
        lng: 63.0,
        windSpeedKt: 110,
        windSpeedKmh: 204,
        pressureHpa: 954,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 135,
        movement: 'WNW @ 9kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 15.0,
        lng: 60.5,
        windSpeedKt: 115,
        windSpeedKmh: 213,
        pressureHpa: 948,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 145,
        movement: 'WNW @ 10kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 16.6,
        lng: 58.2,
        windSpeedKt: 95,
        windSpeedKmh: 176,
        pressureHpa: 964,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 120,
        movement: 'NW @ 11kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 18.2,
        lng: 56.8,
        windSpeedKt: 70,
        windSpeedKmh: 130,
        pressureHpa: 980,
        category: 'Severe Cyclonic Storm',
        gustKt: 90,
        movement: 'NNW @ 9kt'
      }
    ],
    uncertaintyCone: [
      [12.5, 65.2],
      [14.6, 62.0],
      [16.8, 58.6],
      [19.0, 54.8],
      [20.5, 54.5],
      [19.8, 57.8],
      [17.8, 60.2],
      [15.5, 63.5],
      [13.5, 65.8],
      [12.5, 65.2]
    ],
    ensembleModels: [
      {
        id: 'ecmwf',
        name: 'ECMWF IFS',
        agency: 'European Centre',
        color: '#60a5fa',
        track: [[12.5, 65.2], [13.9, 62.8], [15.2, 60.2], [16.8, 57.8], [18.5, 56.2]]
      },
      {
        id: 'gfs',
        name: 'NCEP GFS',
        agency: 'NOAA / USA',
        color: '#f43f5e',
        track: [[12.5, 65.2], [14.2, 62.1], [15.9, 59.3], [17.5, 57.0], [19.2, 55.4]]
      },
      {
        id: 'imd',
        name: 'IMD HWRF',
        agency: 'India Met Dept',
        color: '#eab308',
        track: [[12.5, 65.2], [14.0, 62.5], [15.5, 59.8], [17.2, 57.5], [19.0, 56.0]]
      },
      {
        id: 'ukmet',
        name: 'UKMET Global',
        agency: 'UK Met Office',
        color: '#a855f7',
        track: [[12.5, 65.2], [13.7, 63.2], [14.9, 60.9], [16.4, 58.4], [18.0, 56.9]]
      }
    ],
    metrics: {
      trackErr: 28,
      intErr: -10,
      landfallTimeErrHours: 1.2,
      intensityBias: 'Overestimated Central Pressure'
    }
  },

  meera: {
    id: 'meera',
    code: 'IO-06',
    name: 'DEPRESSION MEERA',
    basin: 'Northeast Bay of Bengal',
    category: 'Depression',
    currentPos: [18.5, 92.0],
    wind: 35,
    windKmh: 65,
    pressure: 998,
    movement: 'N @ 15kt',
    eyeDiameterKm: 0,
    gustKt: 45,
    stormSurgeM: 1.0,
    dvorakTNumber: 'T2.0',
    alertLevel: 'ADVISORY',
    summary: 'Depression Meera tracking northwards across Arakan Coast towards Bangladesh/Myanmar border. Weak low-level circulation with heavy precipitation bands.',
    observedTrack: [
      {
        timeStep: '-24H',
        timestampUTC: '2026-08-30 14:00',
        lat: 14.0,
        lng: 92.5,
        windSpeedKt: 25,
        windSpeedKmh: 46,
        pressureHpa: 1004,
        category: 'Depression',
        gustKt: 35,
        movement: 'N @ 14kt'
      },
      {
        timeStep: '-12H',
        timestampUTC: '2026-08-31 02:00',
        lat: 16.2,
        lng: 92.2,
        windSpeedKt: 30,
        windSpeedKmh: 55,
        pressureHpa: 1000,
        category: 'Depression',
        gustKt: 40,
        movement: 'N @ 15kt'
      },
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 18.5,
        lng: 92.0,
        windSpeedKt: 35,
        windSpeedKmh: 65,
        pressureHpa: 998,
        category: 'Depression',
        gustKt: 45,
        movement: 'N @ 15kt'
      }
    ],
    predictedTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 18.5,
        lng: 92.0,
        windSpeedKt: 35,
        windSpeedKmh: 65,
        pressureHpa: 998,
        category: 'Depression',
        gustKt: 45,
        movement: 'N @ 15kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 21.0,
        lng: 91.8,
        windSpeedKt: 40,
        windSpeedKmh: 74,
        pressureHpa: 994,
        category: 'Deep Depression',
        gustKt: 50,
        movement: 'N @ 16kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 23.5,
        lng: 91.5,
        windSpeedKt: 30,
        windSpeedKmh: 55,
        pressureHpa: 1000,
        category: 'Depression',
        gustKt: 40,
        movement: 'NNE @ 14kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 25.4,
        lng: 91.9,
        windSpeedKt: 20,
        windSpeedKmh: 37,
        pressureHpa: 1006,
        category: 'Depression',
        gustKt: 30,
        movement: 'NE @ 10kt'
      }
    ],
    actualTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 18.5,
        lng: 92.0,
        windSpeedKt: 35,
        windSpeedKmh: 65,
        pressureHpa: 998,
        category: 'Depression',
        gustKt: 45,
        movement: 'N @ 15kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 21.5,
        lng: 91.2,
        windSpeedKt: 45,
        windSpeedKmh: 83,
        pressureHpa: 992,
        category: 'Cyclonic Storm',
        gustKt: 55,
        movement: 'NNW @ 16kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 24.0,
        lng: 90.8,
        windSpeedKt: 35,
        windSpeedKmh: 65,
        pressureHpa: 998,
        category: 'Depression',
        gustKt: 45,
        movement: 'N @ 15kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 26.0,
        lng: 91.4,
        windSpeedKt: 20,
        windSpeedKmh: 37,
        pressureHpa: 1006,
        category: 'Depression',
        gustKt: 25,
        movement: 'NE @ 10kt'
      }
    ],
    uncertaintyCone: [
      [18.5, 92.0],
      [20.8, 90.5],
      [23.2, 89.8],
      [25.8, 90.0],
      [26.2, 92.5],
      [24.0, 92.8],
      [21.5, 92.9],
      [18.5, 92.0]
    ],
    ensembleModels: [
      {
        id: 'ecmwf',
        name: 'ECMWF IFS',
        agency: 'European Centre',
        color: '#60a5fa',
        track: [[18.5, 92.0], [21.2, 91.5], [23.8, 91.0], [25.6, 91.5]]
      },
      {
        id: 'gfs',
        name: 'NCEP GFS',
        agency: 'NOAA / USA',
        color: '#f43f5e',
        track: [[18.5, 92.0], [20.9, 92.0], [23.3, 91.8], [25.2, 92.2]]
      },
      {
        id: 'imd',
        name: 'IMD HWRF',
        agency: 'India Met Dept',
        color: '#eab308',
        track: [[18.5, 92.0], [21.0, 91.8], [23.5, 91.5], [25.4, 91.9]]
      },
      {
        id: 'ukmet',
        name: 'UKMET Global',
        agency: 'UK Met Office',
        color: '#a855f7',
        track: [[18.5, 92.0], [21.4, 91.3], [24.1, 90.9], [25.8, 91.3]]
      }
    ],
    metrics: {
      trackErr: 65,
      intErr: 2,
      landfallTimeErrHours: -0.8,
      intensityBias: 'Accurate Minimum Pressure'
    }
  },

  amrita: {
    id: 'amrita',
    code: 'IO-07',
    name: 'SUPER CYCLONE AMRITA',
    basin: 'South Bay of Bengal & Andaman Sea',
    category: 'Super Cyclonic Storm',
    currentPos: [10.2, 88.0],
    wind: 135,
    windKmh: 250,
    pressure: 918,
    movement: 'NW @ 14kt',
    eyeDiameterKm: 18,
    gustKt: 165,
    stormSurgeM: 5.4,
    dvorakTNumber: 'T6.5',
    alertLevel: 'EMERGENCY',
    summary: 'Catastrophic Category 5 equivalent Super Cyclone Amrita with well-defined pinhole eye and symmetric deep convection rings. Poses extreme threat to eastern littoral states.',
    observedTrack: [
      {
        timeStep: '-24H',
        timestampUTC: '2026-08-30 14:00',
        lat: 6.8,
        lng: 91.8,
        windSpeedKt: 75,
        windSpeedKmh: 139,
        pressureHpa: 975,
        category: 'Severe Cyclonic Storm',
        gustKt: 95,
        movement: 'NW @ 12kt'
      },
      {
        timeStep: '-12H',
        timestampUTC: '2026-08-31 02:00',
        lat: 8.5,
        lng: 89.9,
        windSpeedKt: 105,
        windSpeedKmh: 194,
        pressureHpa: 950,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 130,
        movement: 'NW @ 13kt'
      },
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 10.2,
        lng: 88.0,
        windSpeedKt: 135,
        windSpeedKmh: 250,
        pressureHpa: 918,
        category: 'Super Cyclonic Storm',
        gustKt: 165,
        movement: 'NW @ 14kt',
        quadrantRadii: {
          r34: [180, 160, 140, 150],
          r50: [100, 90, 80, 85],
          r64: [60, 55, 45, 50]
        }
      }
    ],
    predictedTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 10.2,
        lng: 88.0,
        windSpeedKt: 135,
        windSpeedKmh: 250,
        pressureHpa: 918,
        category: 'Super Cyclonic Storm',
        gustKt: 165,
        movement: 'NW @ 14kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 12.8,
        lng: 85.8,
        windSpeedKt: 140,
        windSpeedKmh: 259,
        pressureHpa: 912,
        category: 'Super Cyclonic Storm',
        gustKt: 175,
        movement: 'NW @ 15kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 15.5,
        lng: 83.5,
        windSpeedKt: 130,
        windSpeedKmh: 241,
        pressureHpa: 926,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 160,
        movement: 'NW @ 15kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 18.0,
        lng: 81.8,
        windSpeedKt: 100,
        windSpeedKmh: 185,
        pressureHpa: 955,
        category: 'Very Severe Cyclonic Storm',
        gustKt: 125,
        movement: 'NNW @ 13kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 20.2,
        lng: 81.0,
        windSpeedKt: 55,
        windSpeedKmh: 102,
        pressureHpa: 988,
        category: 'Cyclonic Storm',
        gustKt: 70,
        movement: 'N @ 10kt'
      }
    ],
    actualTrack: [
      {
        timeStep: '0H',
        timestampUTC: '2026-08-31 14:00',
        lat: 10.2,
        lng: 88.0,
        windSpeedKt: 135,
        windSpeedKmh: 250,
        pressureHpa: 918,
        category: 'Super Cyclonic Storm',
        gustKt: 165,
        movement: 'NW @ 14kt'
      },
      {
        timeStep: '12H',
        timestampUTC: '2026-09-01 02:00',
        lat: 12.9,
        lng: 85.5,
        windSpeedKt: 145,
        windSpeedKmh: 268,
        pressureHpa: 908,
        category: 'Super Cyclonic Storm',
        gustKt: 180,
        movement: 'NW @ 15kt'
      },
      {
        timeStep: '24H',
        timestampUTC: '2026-09-01 14:00',
        lat: 15.8,
        lng: 83.1,
        windSpeedKt: 135,
        windSpeedKmh: 250,
        pressureHpa: 920,
        category: 'Super Cyclonic Storm',
        gustKt: 165,
        movement: 'NW @ 15kt'
      },
      {
        timeStep: '36H',
        timestampUTC: '2026-09-02 02:00',
        lat: 18.4,
        lng: 81.4,
        windSpeedKt: 110,
        windSpeedKmh: 204,
        pressureHpa: 948,
        category: 'Extremely Severe Cyclonic Storm',
        gustKt: 135,
        movement: 'NNW @ 14kt'
      },
      {
        timeStep: '48H',
        timestampUTC: '2026-09-02 14:00',
        lat: 20.8,
        lng: 80.5,
        windSpeedKt: 60,
        windSpeedKmh: 111,
        pressureHpa: 984,
        category: 'Severe Cyclonic Storm',
        gustKt: 75,
        movement: 'N @ 11kt'
      }
    ],
    uncertaintyCone: [
      [10.2, 88.0],
      [12.2, 84.8],
      [14.8, 82.0],
      [17.4, 80.0],
      [20.8, 78.8],
      [21.5, 82.2],
      [19.0, 83.8],
      [16.2, 85.0],
      [13.5, 86.8],
      [10.2, 88.0]
    ],
    ensembleModels: [
      {
        id: 'ecmwf',
        name: 'ECMWF IFS',
        agency: 'European Centre',
        color: '#60a5fa',
        track: [[10.2, 88.0], [12.9, 85.6], [15.7, 83.2], [18.2, 81.6], [20.5, 80.8]]
      },
      {
        id: 'gfs',
        name: 'NCEP GFS',
        agency: 'NOAA / USA',
        color: '#f43f5e',
        track: [[10.2, 88.0], [12.6, 86.0], [15.1, 83.9], [17.6, 82.2], [19.8, 81.3]]
      },
      {
        id: 'imd',
        name: 'IMD HWRF',
        agency: 'India Met Dept',
        color: '#eab308',
        track: [[10.2, 88.0], [12.8, 85.8], [15.5, 83.5], [18.0, 81.8], [20.2, 81.0]]
      },
      {
        id: 'ukmet',
        name: 'UKMET Global',
        agency: 'UK Met Office',
        color: '#a855f7',
        track: [[10.2, 88.0], [13.1, 85.3], [16.0, 82.8], [18.6, 81.2], [21.0, 80.2]]
      }
    ],
    metrics: {
      trackErr: 34,
      intErr: -8,
      landfallTimeErrHours: -1.0,
      intensityBias: 'Peak Intensity Reached 6h Earlier'
    }
  }
};

export const mockRadarStations: RadarStation[] = [
  {
    id: 'DWR-PARADIP',
    name: 'Paradip Doppler Weather Radar',
    location: [20.26, 86.67],
    status: 'ACTIVE_SWEEP',
    frequency: 'S-Band 2.8 GHz',
    rangeKm: 500,
    windReading: 'NNE @ 32 kt (gust 46 kt)',
    rainRate: '18.4 mm/hr'
  },
  {
    id: 'DWR-VIZAG',
    name: 'Visakhapatnam DWR',
    location: [17.68, 83.21],
    status: 'ONLINE',
    frequency: 'S-Band 2.8 GHz',
    rangeKm: 500,
    windReading: 'NE @ 28 kt',
    rainRate: '8.2 mm/hr'
  },
  {
    id: 'DWR-CHENNAI',
    name: 'Chennai Port DWR',
    location: [13.08, 80.27],
    status: 'ONLINE',
    frequency: 'C-Band 5.6 GHz',
    rangeKm: 400,
    windReading: 'WNW @ 18 kt',
    rainRate: '2.1 mm/hr'
  },
  {
    id: 'DWR-KOLKATA',
    name: 'Kolkata Met DWR',
    location: [22.57, 88.36],
    status: 'ONLINE',
    frequency: 'S-Band 2.8 GHz',
    rangeKm: 500,
    windReading: 'E @ 22 kt',
    rainRate: '5.0 mm/hr'
  },
  {
    id: 'DWR-MUMBAI',
    name: 'Mumbai Colaba DWR',
    location: [18.90, 72.81],
    status: 'ONLINE',
    frequency: 'S-Band 2.8 GHz',
    rangeKm: 500,
    windReading: 'SW @ 14 kt',
    rainRate: '0.0 mm/hr'
  },
  {
    id: 'DWR-VERAVAL',
    name: 'Veraval Radar Station',
    location: [20.90, 70.36],
    status: 'ACTIVE_SWEEP',
    frequency: 'C-Band 5.6 GHz',
    rangeKm: 400,
    windReading: 'SSW @ 26 kt',
    rainRate: '4.5 mm/hr'
  }
];

export const mockOceanBuoys: OceanBuoy[] = [
  {
    id: 'BD-08',
    name: 'NIOT Deep Sea Buoy BD08 (Bay of Bengal)',
    location: [18.10, 89.60],
    sst: 29.8,
    waveHeightM: 4.8,
    pressureHpa: 986,
    windGustKt: 58
  },
  {
    id: 'BD-11',
    name: 'NIOT Moored Buoy BD11 (Central Bay)',
    location: [14.00, 87.00],
    sst: 30.2,
    waveHeightM: 6.2,
    pressureHpa: 976,
    windGustKt: 74
  },
  {
    id: 'AD-02',
    name: 'NIOT Arabian Sea Buoy AD02',
    location: [15.00, 69.00],
    sst: 28.9,
    waveHeightM: 3.4,
    pressureHpa: 994,
    windGustKt: 42
  },
  {
    id: 'AD-04',
    name: 'NIOT Arabian Sea Buoy AD04',
    location: [12.00, 66.50],
    sst: 30.1,
    waveHeightM: 5.6,
    pressureHpa: 968,
    windGustKt: 82
  }
];
