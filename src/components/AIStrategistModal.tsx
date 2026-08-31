import React, { useState } from 'react';
import { EnvironmentalParams, InterventionItem, SimulationResultMetrics } from '../types';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  CheckCircle2, 
  Flame, 
  Wind, 
  Trees, 
  ShieldAlert, 
  TrendingDown, 
  HelpCircle, 
  Activity,
  Bot
} from 'lucide-react';

interface AIStrategistModalProps {
  params: EnvironmentalParams;
  interventions: InterventionItem[];
  metrics: SimulationResultMetrics;
}

interface AnalysisResult {
  summary: string;
  canyonVortexDiagnostic: string;
  thermalImpact: string;
  recommendedInterventions: Array<{
    title: string;
    description: string;
    expectedImpact: string;
    priority: 'Alta' | 'Media' | 'Baja';
  }>;
  quantitativeProjection: {
    deltaTempC: number;
    deltaPM25Percent: number;
    deltaNO2Percent: number;
    utciComfortImprovement: string;
    runoffReductionPercent: number;
  };
  monitoringKeypoints: string[];
}

export const AIStrategistModal: React.FC<AIStrategistModalProps> = ({
  params,
  interventions,
  metrics
}) => {
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [focusArea, setFocusArea] = useState<string>('Cañón urbano comercial y escolar mixto');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRunAnalysis = async (customPrompt?: string) => {
    setIsLoading(true);
    setErrorMsg(null);

    const scenarioPayload = {
      params,
      activeInterventions: interventions.map(i => ({ name: i.name, category: i.category, zone: i.zone })),
      currentMetrics: {
        baselinePM25: metrics.baseline.avgPedestrianPM25,
        interventionPM25: metrics.intervention.avgPedestrianPM25,
        deltaPM25: metrics.deltas.deltaPM25Percent,
        deltaTempC: metrics.deltas.deltaSurfaceTempC
      }
    };

    try {
      const res = await fetch('/api/gemini/analyze-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioData: scenarioPayload,
          userPrompt: customPrompt || userPrompt || 'Generar plan estratégico integral para optimizar biofiltración de PM2.5 y reducción de estrés térmico.',
          focusArea
        })
      });

      const data = await res.json();
      if (data.success && data.analysis) {
        setAnalysisResult(data.analysis);
      } else {
        setErrorMsg(data.error || 'No se pudo completar el análisis.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Error de comunicación con el servicio de IA.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/50 via-slate-900 to-indigo-950/40 p-6 sm:p-8 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Estratega Ambiental & Asesor de Naturaleza Urbana con IA
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Motor analítico con modelo Gemini 3.7 Flash para evaluación biofísica a microescala y planes de acción personalizados.
            </p>
          </div>
        </div>
      </div>

      {/* Query & Consultation Input Box */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl backdrop-blur-md">
        <div className="flex flex-col gap-3">
          <label className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            Consulta o Caso Específico de Estudio:
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Ej: ¿Cómo diseñar el estrato arbóreo en una calle estrecha para no bloquear la dispersión de humo?"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="flex-1 rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />

            <button
              onClick={() => handleRunAnalysis()}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:opacity-90 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analizando Gemelo...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Ejecutar Diagnóstico IA</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Consultation Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-[11px] text-slate-400">Consultas Rápidas:</span>
            <button
              onClick={() => {
                const prompt = "Optimizar mitigación de PM2.5 en acera de sotavento con setos bajos";
                setUserPrompt(prompt);
                handleRunAnalysis(prompt);
              }}
              className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
            >
              🌿 Escudo de setos frente a tubos de escape
            </button>
            <button
              onClick={() => {
                const prompt = "Plan de choque para mitigar ola de calor extremo de 42°C en entorno escolar";
                setUserPrompt(prompt);
                handleRunAnalysis(prompt);
              }}
              className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
            >
              ❄️ Plan de choque calor extremo 42°C
            </button>
            <button
              onClick={() => {
                const prompt = "Estrategia de pavimentos reflectivos y drenantes para evitar recalentamiento nocturno";
                setUserPrompt(prompt);
                handleRunAnalysis(prompt);
              }}
              className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
            >
              🧱 Pavimentos fríos & drenaje
            </button>
          </div>
        </div>
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div className="flex flex-col gap-5 rounded-3xl border border-cyan-500/40 bg-slate-900/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          
          {/* Executive Summary */}
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-300 uppercase">
              <Bot className="h-4 w-4" />
              <span>Diagnóstico Cuantitativo del Gemelo Digital:</span>
            </div>
            <h3 className="mt-2 text-lg sm:text-xl font-bold text-white leading-relaxed">
              {analysisResult.summary}
            </h3>
          </div>

          {/* Dual Column Diagnostic Mechanics */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
                <Wind className="h-4 w-4" />
                <span>Dinámica de Fluidos & Vórtice de Cañón</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {analysisResult.canyonVortexDiagnostic}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-400">
                <Flame className="h-4 w-4" />
                <span>Balance Radiativo & Estrés Térmico (UTCI)</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {analysisResult.thermalImpact}
              </p>
            </div>
          </div>

          {/* Quantitative Projections Grid */}
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 block mb-3">
              Proyección de Impacto con Soluciones SbN Recomendadas:
            </span>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-950/80 p-3 border border-emerald-500/20 text-center">
                <span className="text-[10px] text-slate-400 block">Reducción PM2.5:</span>
                <span className="text-lg font-extrabold text-emerald-400">
                  {analysisResult.quantitativeProjection.deltaPM25Percent}%
                </span>
              </div>
              <div className="rounded-xl bg-slate-950/80 p-3 border border-emerald-500/20 text-center">
                <span className="text-[10px] text-slate-400 block">Caída Térmica:</span>
                <span className="text-lg font-extrabold text-cyan-300">
                  {analysisResult.quantitativeProjection.deltaTempC}°C
                </span>
              </div>
              <div className="rounded-xl bg-slate-950/80 p-3 border border-emerald-500/20 text-center">
                <span className="text-[10px] text-slate-400 block">Reducción NO₂:</span>
                <span className="text-lg font-extrabold text-teal-400">
                  {analysisResult.quantitativeProjection.deltaNO2Percent}%
                </span>
              </div>
              <div className="rounded-xl bg-slate-950/80 p-3 border border-emerald-500/20 text-center">
                <span className="text-[10px] text-slate-400 block">Drenaje Pluvial:</span>
                <span className="text-lg font-extrabold text-sky-400">
                  +{analysisResult.quantitativeProjection.runoffReductionPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Interventions Action List */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Paquete de Acciones de Bioingeniería Urbana Recomendadas:
            </h4>
            <div className="space-y-3">
              {analysisResult.recommendedInterventions.map((item, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{item.title}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                        item.priority === 'Alta' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        Prioridad {item.priority}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="sm:max-w-[200px] rounded-lg bg-slate-900 p-2.5 border border-slate-800 text-[11px] text-emerald-300 font-medium">
                    {item.expectedImpact}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monitoring Keypoints */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Puntos Clave para la Red de Monitoreo IoT:
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {analysisResult.monitoringKeypoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}

    </div>
  );
};
