export type ViewMode = 'presentation' | 'digital_twin' | 'catalog' | 'ai_strategist' | 'report';

export type SimulationLayer = 'all' | 'pm25' | 'no2' | 'thermal' | 'wind' | 'utci';

export type CanyonGeometry = 'narrow' | 'regular' | 'wide' | 'asymmetric';

export interface EnvironmentalParams {
  trafficVolume: number; // veh/hour (100 - 3000)
  ambientTemperature: number; // °C (20 - 46)
  solarRadiation: number; // W/m² (100 - 1100)
  windSpeed: number; // m/s (0.5 - 12)
  windDirection: 'perpendicular' | 'parallel' | 'oblique'; // relative to canyon axis
  canyonAspectRatio: number; // H/W ratio (0.5 to 3.0)
  relativeHumidity: number; // % (15 - 90)
  timeOfDay: number; // Hour (0 - 24)
}

export type InterventionType = 
  | 'canopy_tree'
  | 'hedge_barrier'
  | 'green_facade'
  | 'green_roof'
  | 'miyawaki_forest'
  | 'cool_pavement'
  | 'bioswale_water';

export interface InterventionItem {
  id: string;
  type: InterventionType;
  name: string;
  category: 'Canopia Arbórea' | 'Barreras Vegetales' | 'Envolvente Verde' | 'Pavimentos y Agua' | 'Microbosques';
  x: number; // relative position [0..100]
  y: number; // relative position [0..100]
  zone: 'sidewalk_left' | 'sidewalk_right' | 'roadway' | 'facade_left' | 'facade_right' | 'roof_left' | 'roof_right' | 'central_median';
  species?: string;
  lai?: number; // Leaf Area Index (m²/m²)
  pmFiltrationRate: number; // % estimated reduction
  no2AbsorptionRate: number; // % estimated reduction
  coolingDeltaC: number; // °C localized surface/air cooling
  albedoEffect: number; // delta albedo
  evapotranspirationLitersDay: number;
  costEstimate: 'Bajo' | 'Medio' | 'Alto';
  maintenanceScore: 'Fácil' | 'Moderado' | 'Especializado';
}

export interface SensorProbe {
  id: string;
  name: string;
  zone: string;
  height: number; // meters from ground (e.g. 1.5m pedestrian level, 12m canyon top)
  x: number; // % canvas
  y: number; // % canvas
  readings: {
    pm25: number; // µg/m³
    pm10: number; // µg/m³
    no2: number; // ppb
    tAir: number; // °C
    tSurface: number; // °C
    utci: number; // °C (Universal Thermal Climate Index)
    utciCategory: string;
    windSpeed: number; // m/s
  };
}

export interface SimulationResultMetrics {
  baseline: {
    avgPedestrianPM25: number;
    avgPedestrianPM10: number;
    avgPedestrianNO2: number;
    maxSurfaceTemp: number;
    avgPedestrianAirTemp: number;
    utciStressIndex: string;
    vortexEntrapmentSeverity: 'Crítico' | 'Alto' | 'Moderado' | 'Bajo';
  };
  intervention: {
    avgPedestrianPM25: number;
    avgPedestrianPM10: number;
    avgPedestrianNO2: number;
    maxSurfaceTemp: number;
    avgPedestrianAirTemp: number;
    utciStressIndex: string;
    vortexEntrapmentSeverity: 'Crítico' | 'Alto' | 'Moderado' | 'Bajo';
  };
  deltas: {
    deltaPM25Percent: number;
    deltaPM10Percent: number;
    deltaNO2Percent: number;
    deltaSurfaceTempC: number;
    deltaAirTempC: number;
    annualCO2SequesteredKg: number;
    annualStormwaterRetainedM3: number;
    respiratoryReliefScore: number; // 0 - 100
  };
}

export interface PresentationSlide {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  contentTitle: string;
  keyTakeaway: string;
  bullets: Array<{
    title: string;
    desc: string;
    highlight?: string;
    iconName?: string;
  }>;
  metrics?: Array<{
    label: string;
    value: string;
    sublabel: string;
    trend: 'down' | 'up' | 'neutral';
    color: string;
  }>;
  diagramType: 'concept_flow' | 'street_canyon_cfd' | 'digital_twin_arch' | 'sbn_portfolio' | 'metrics_matrix' | 'policy_roadmap';
  speakerNotes: string;
}

export interface PlantSpeciesDetail {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  type: 'Árbol caducifolio' | 'Árbol perennifolio' | 'Arbusto / Seto denso' | 'Trepador / Enredadera' | 'Herbácea tapizante';
  lai: number;
  pmDepositionVelocity: string; // cm/s
  coolingCapacity: string;
  waterNeed: 'Baja' | 'Media' | 'Alta';
  bvocEmissionRisk: 'Nulo' | 'Muy Bajo' | 'Bajo' | 'Medio';
  pollenAllergenicIndex: 'Bajo' | 'Medio' | 'Alto';
  maxHeightM: number;
  crownDiameterM: number;
  idealApplication: string;
  keyTrait: string;
}
