/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ViewMode, 
  EnvironmentalParams, 
  InterventionItem, 
  InterventionType, 
  SimulationLayer, 
  SimulationResultMetrics,
  SensorProbe
} from './types';
import { SBN_CATALOG_ITEMS } from './data/natureSolutions';
import { Navbar } from './components/Navbar';
import { PresentationMode } from './components/PresentationMode';
import { DigitalTwinCanvas } from './components/DigitalTwinCanvas';
import { SimulationControls } from './components/SimulationControls';
import { InterventionToolbox } from './components/InterventionToolbox';
import { MetricsDashboard } from './components/MetricsDashboard';
import { SpeciesCatalog } from './components/SpeciesCatalog';
import { AIStrategistModal } from './components/AIStrategistModal';
import { ImpactReport } from './components/ImpactReport';
import { Sparkles, Layers, Presentation, Trees, Activity } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [currentMode, setCurrentMode] = useState<ViewMode>('presentation');
  const [simulationLayer, setSimulationLayer] = useState<SimulationLayer>('all');
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [isNarrationEnabled, setIsNarrationEnabled] = useState<boolean>(false);

  // Environmental Parameters
  const [params, setParams] = useState<EnvironmentalParams>({
    trafficVolume: 1800,
    ambientTemperature: 35,
    solarRadiation: 850,
    windSpeed: 2.2,
    windDirection: 'perpendicular',
    canyonAspectRatio: 1.4,
    relativeHumidity: 35,
    timeOfDay: 14
  });

  // Active SbN Interventions in the Digital Twin
  const [interventions, setInterventions] = useState<InterventionItem[]>([
    {
      id: 'init-tree',
      type: 'canopy_tree',
      name: 'Canopia Arbórea Alta y Porosa',
      category: 'Canopia Arbórea',
      x: 35,
      y: 75,
      zone: 'sidewalk_left',
      species: 'Platanus x hispanica',
      lai: 4.6,
      pmFiltrationRate: 28,
      no2AbsorptionRate: 22,
      coolingDeltaC: 4.5,
      albedoEffect: 0.18,
      evapotranspirationLitersDay: 380,
      costEstimate: 'Medio',
      maintenanceScore: 'Moderado'
    },
    {
      id: 'init-hedge',
      type: 'hedge_barrier',
      name: 'Setos y Barreras Vegetales Bajas (1.8m)',
      category: 'Barreras Vegetales',
      x: 40,
      y: 82,
      zone: 'sidewalk_right',
      species: 'Ligustrum vulgare',
      lai: 5.8,
      pmFiltrationRate: 42,
      no2AbsorptionRate: 18,
      coolingDeltaC: 2.2,
      albedoEffect: 0.12,
      evapotranspirationLitersDay: 120,
      costEstimate: 'Bajo',
      maintenanceScore: 'Fácil'
    }
  ]);

  // Handle Parameter Changes
  const handleUpdateParams = (newParams: Partial<EnvironmentalParams>) => {
    setParams(prev => ({ ...prev, ...newParams }));
  };

  const handleResetParams = () => {
    setParams({
      trafficVolume: 1800,
      ambientTemperature: 35,
      solarRadiation: 850,
      windSpeed: 2.2,
      windDirection: 'perpendicular',
      canyonAspectRatio: 1.4,
      relativeHumidity: 35,
      timeOfDay: 14
    });
  };

  // Handle Intervention Toggling
  const handleToggleIntervention = (type: InterventionType) => {
    const existing = interventions.find(i => i.type === type);
    if (existing) {
      setInterventions(prev => prev.filter(i => i.type !== type));
    } else {
      const template = SBN_CATALOG_ITEMS.find(item => item.type === type);
      if (template) {
        const newItem: InterventionItem = {
          ...template,
          id: `int-${type}-${Date.now()}`,
          x: 50,
          y: 75
        };
        setInterventions(prev => [...prev, newItem]);
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.8 }
        });
      }
    }
  };

  const handleApplyPresetBundle = (bundle: 'max_air' | 'max_cool' | 'complete_resilience') => {
    let typesToEnable: InterventionType[] = [];
    if (bundle === 'max_air') {
      typesToEnable = ['canopy_tree', 'hedge_barrier', 'green_facade'];
    } else if (bundle === 'max_cool') {
      typesToEnable = ['canopy_tree', 'cool_pavement', 'green_roof'];
    } else if (bundle === 'complete_resilience') {
      typesToEnable = ['canopy_tree', 'hedge_barrier', 'green_facade', 'green_roof', 'cool_pavement', 'bioswale_water'];
    }

    const newItems: InterventionItem[] = [];
    typesToEnable.forEach(type => {
      const template = SBN_CATALOG_ITEMS.find(item => item.type === type);
      if (template) {
        newItems.push({
          ...template,
          id: `bundle-${type}-${Date.now()}`,
          x: 50,
          y: 75
        });
      }
    });

    setInterventions(newItems);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleClearAllInterventions = () => {
    setInterventions([]);
  };

  // Dynamic Physical & Bio-Filtration Metrics Model
  const metrics: SimulationResultMetrics = useMemo(() => {
    const trafficFactor = params.trafficVolume / 1000;
    const solarFactor = params.solarRadiation / 800;
    const aspectFactor = Math.max(0.7, params.canyonAspectRatio);
    const windFactor = Math.max(0.4, 3.5 / params.windSpeed);

    // Baseline (Without NbS)
    const basePM25 = 18.0 + trafficFactor * 14.5 * aspectFactor * (params.windDirection === 'perpendicular' ? 1.35 : 0.85);
    const basePM10 = basePM25 * 1.65;
    const baseNO2 = 22.0 + trafficFactor * 18.0 * aspectFactor * windFactor;
    const baseMaxSurface = params.ambientTemperature + solarFactor * 18.5 * (1 - 0.15); // Albedo ~0.15
    const baseAirTemp = params.ambientTemperature + solarFactor * 3.8 * aspectFactor;

    // Reductions from Active Interventions
    let totalPMReductionRate = 0;
    let totalNO2ReductionRate = 0;
    let totalCoolingDelta = 0;
    let totalCO2Kg = 0;
    let totalStormwaterM3 = 0;

    interventions.forEach(item => {
      totalPMReductionRate += item.pmFiltrationRate * 0.45;
      totalNO2ReductionRate += item.no2AbsorptionRate * 0.4;
      totalCoolingDelta += item.coolingDeltaC * 0.35;
      totalCO2Kg += item.evapotranspirationLitersDay > 0 ? 120 : 15;
      totalStormwaterM3 += item.type === 'bioswale_water' ? 85 : item.type === 'green_roof' ? 45 : 15;
    });

    // Capping realistic bounds
    const cappedPMPercent = Math.min(58, Math.max(0, totalPMReductionRate));
    const cappedNO2Percent = Math.min(48, Math.max(0, totalNO2ReductionRate));
    const cappedCoolingC = Math.min(14.5, Math.max(0, totalCoolingDelta));

    const intervPM25 = Math.max(6.0, basePM25 * (1 - cappedPMPercent / 100));
    const intervPM10 = Math.max(10.0, basePM10 * (1 - cappedPMPercent / 100));
    const intervNO2 = Math.max(10.0, baseNO2 * (1 - cappedNO2Percent / 100));
    const intervMaxSurface = Math.max(params.ambientTemperature + 1.0, baseMaxSurface - cappedCoolingC);
    const intervAirTemp = Math.max(params.ambientTemperature - 1.5, baseAirTemp - (cappedCoolingC * 0.32));

    const respiratoryScore = Math.min(100, Math.round(50 + (cappedPMPercent * 0.6) + (cappedCoolingC * 2.2)));

    return {
      baseline: {
        avgPedestrianPM25: basePM25,
        avgPedestrianPM10: basePM10,
        avgPedestrianNO2: baseNO2,
        maxSurfaceTemp: baseMaxSurface,
        avgPedestrianAirTemp: baseAirTemp,
        utciStressIndex: baseAirTemp > 38 ? 'Estrés Térmico Muy Fuerte' : baseAirTemp > 32 ? 'Estrés Térmico Fuerte' : 'Estrés Moderado',
        vortexEntrapmentSeverity: aspectFactor > 1.4 ? 'Crítico' : 'Moderado'
      },
      intervention: {
        avgPedestrianPM25: intervPM25,
        avgPedestrianPM10: intervPM10,
        avgPedestrianNO2: intervNO2,
        maxSurfaceTemp: intervMaxSurface,
        avgPedestrianAirTemp: intervAirTemp,
        utciStressIndex: intervAirTemp > 35 ? 'Estrés Moderado' : 'Confort Térmico Aceptable',
        vortexEntrapmentSeverity: interventions.some(i => i.type === 'hedge_barrier') ? 'Bajo' : 'Moderado'
      },
      deltas: {
        deltaPM25Percent: cappedPMPercent,
        deltaPM10Percent: cappedPMPercent * 0.95,
        deltaNO2Percent: cappedNO2Percent,
        deltaSurfaceTempC: cappedCoolingC,
        deltaAirTempC: cappedCoolingC * 0.32,
        annualCO2SequesteredKg: totalCO2Kg,
        annualStormwaterRetainedM3: totalStormwaterM3,
        respiratoryReliefScore: respiratoryScore
      }
    };
  }, [params, interventions]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      
      {/* Top Main Navigation Bar */}
      <Navbar
        currentMode={currentMode}
        onSelectMode={(mode) => setCurrentMode(mode)}
        activeInterventionsCount={interventions.length}
        onResetInterventions={handleClearAllInterventions}
        isNarrationEnabled={isNarrationEnabled}
        onToggleNarration={() => setIsNarrationEnabled(!isNarrationEnabled)}
        onOpenReport={() => setCurrentMode('report')}
        onOpenAIStrategist={() => setCurrentMode('ai_strategist')}
        isComparing={isComparing}
        onToggleCompare={() => setIsComparing(!isComparing)}
      />

      {/* Main Container */}
      <main className="mx-auto flex-1 w-full max-w-7xl px-4 py-6 sm:px-6">
        
        {/* VIEW 1: EXECUTIVE SLIDE DECK PRESENTATION */}
        {currentMode === 'presentation' && (
          <PresentationMode
            onSwitchToDigitalTwin={() => setCurrentMode('digital_twin')}
            isNarrationEnabled={isNarrationEnabled}
            onToggleNarration={() => setIsNarrationEnabled(!isNarrationEnabled)}
          />
        )}

        {/* VIEW 2: 2.5D CFD & THERMAL DIGITAL TWIN SIMULATOR */}
        {currentMode === 'digital_twin' && (
          <div className="flex flex-col gap-6">
            
            {/* Top Intro Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-bold text-white">
                    Simulador Gemelo Digital a Microescala 2.5D
                  </h2>
                  <p className="text-xs text-slate-400">
                    Modelado interactivo de vórtices en cañón urbano, dispersión de partículas y bio-captura con SbN.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentMode('presentation')}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                >
                  <Presentation className="h-3.5 w-3.5" />
                  <span>Ver Presentación</span>
                </button>
                <button
                  onClick={() => setCurrentMode('ai_strategist')}
                  className="flex items-center gap-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Consultar IA</span>
                </button>
              </div>
            </div>

            {/* Interactive Canvas */}
            <DigitalTwinCanvas
              params={params}
              interventions={interventions}
              onAddIntervention={(type, zone) => handleToggleIntervention(type)}
              onRemoveIntervention={(id) => setInterventions(prev => prev.filter(i => i.id !== id))}
              simulationLayer={simulationLayer}
              onSelectLayer={(layer) => setSimulationLayer(layer)}
              metrics={metrics}
              isComparing={isComparing}
            />

            {/* Real-time Environmental Deltas Dashboard */}
            <MetricsDashboard metrics={metrics} />

            {/* Environmental Dials & Geometry Controls */}
            <SimulationControls
              params={params}
              onChangeParams={handleUpdateParams}
              onResetParams={handleResetParams}
            />

            {/* Nature-Based Solutions (SbN) Intervention Toolbox */}
            <InterventionToolbox
              activeInterventions={interventions}
              onToggleIntervention={handleToggleIntervention}
              onApplyPresetBundle={handleApplyPresetBundle}
              onClearAll={handleClearAllInterventions}
            />

          </div>
        )}

        {/* VIEW 3: BOTANICAL & SBN SOLUTIONS CATALOG */}
        {currentMode === 'catalog' && (
          <SpeciesCatalog />
        )}

        {/* VIEW 4: GEMINI AI ENVIRONMENTAL STRATEGIST */}
        {currentMode === 'ai_strategist' && (
          <AIStrategistModal
            params={params}
            interventions={interventions}
            metrics={metrics}
          />
        )}

        {/* VIEW 5: EXECUTIVE IMPACT REPORT & EXPORT */}
        {currentMode === 'report' && (
          <ImpactReport
            params={params}
            interventions={interventions}
            metrics={metrics}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap items-center justify-between gap-2">
          <span>AeroMicroTwin © 2026 — Gemelo Digital de Calidad del Aire y Calor Urbano (SbN)</span>
          <span className="text-[11px] text-slate-400">
            Modelado CFD Microclimático • Red de Sensores IoT 1.5m • Soluciones Basadas en la Naturaleza
          </span>
        </div>
      </footer>

    </div>
  );
}

