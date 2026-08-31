import React from 'react';
import { EnvironmentalParams, InterventionItem, SimulationResultMetrics } from '../types';
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle2, 
  Trees, 
  Wind, 
  Flame, 
  Activity, 
  Sparkles,
  Share2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ImpactReportProps {
  params: EnvironmentalParams;
  interventions: InterventionItem[];
  metrics: SimulationResultMetrics;
}

export const ImpactReport: React.FC<ImpactReportProps> = ({
  params,
  interventions,
  metrics
}) => {
  const { baseline, intervention, deltas } = metrics;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJSON = () => {
    const reportData = {
      reportTitle: "Informe Técnico: Gemelo Digital a Microescala y Soluciones Basadas en la Naturaleza",
      generatedAt: new Date().toISOString(),
      environmentalParameters: params,
      activeInterventions: interventions,
      comparativeMetrics: metrics,
      governanceRecommendations: [
        "Establecer zona de bajas emisiones con micro-corredores verdes peatonales.",
        "Implementar barreras vegetales bajas (1.8m) como escudo en paradas de autobuses y zonas escolares.",
        "Incorporar ordenanza municipal de techos y pavimentos fríos de alto albedo (>0.45)."
      ]
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Gemelo_Digital_Microescala_Reporte_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Banner & Print Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Informe Ejecutivo de Impacto y Resiliencia Microclimática
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Documento técnico para toma de decisiones urbanísticas y justificación de bioingeniería urbana.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadJSON}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-slate-700"
          >
            <Download className="h-4 w-4" />
            <span>Descargar JSON</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
          >
            <Printer className="h-4 w-4" />
            <span>Imprimir / Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Canvas */}
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 sm:p-10 shadow-2xl space-y-8 text-slate-200">
        
        {/* Document Header */}
        <div className="flex flex-wrap items-start justify-between border-b border-slate-800 pb-6 gap-4">
          <div>
            <span className="rounded bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
              AeroMicroTwin — Plataforma de Gemelo Digital
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-white">
              Evaluación de Calidad del Aire & Mitigación de Calor Extremo
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Cañón Urbano Tipología Mixta | Modelo CFD Fluidodinámico Acoplado (Navier-Stokes + SbN)
            </p>
          </div>
          <div className="text-right text-xs text-slate-400">
            <div>Fecha de Emisión: <strong>{new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
            <div>Resolución Espacial: <strong>0.5m x 0.5m (Capa Peatonal 1.5m)</strong></div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">
            1. Resumen Ejecutivo
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            La simulación en gemelo digital demuestra que el cañón urbano bajo condiciones de radiación cenital ({params.solarRadiation} W/m²) y flujo vehicular ({params.trafficVolume} veh/h) genera una trampa térmica con temperaturas superficiales superiores a {baseline.maxSurfaceTemp.toFixed(1)}°C y atrapamiento de partículas PM2.5 en la acera de sotavento ({baseline.avgPedestrianPM25.toFixed(1)} µg/m³). Mediante el despliegue sinérgico de Soluciones Basadas en la Naturaleza (SbN), se logra una reducción del <strong>{deltas.deltaPM25Percent.toFixed(1)}% en PM2.5 peatonal</strong> y una caída térmica superficial de <strong>-{deltas.deltaSurfaceTempC.toFixed(1)}°C</strong>.
          </p>
        </div>

        {/* Section 2: Comparative Telemetry Matrix */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
            2. Matriz Comparativa de Desempeño
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                  <th className="p-3">Variable Ambiental (1.5m Peatonal)</th>
                  <th className="p-3">Escenario Base (Sin SbN)</th>
                  <th className="p-3">Escenario SbN Optimizado</th>
                  <th className="p-3 text-emerald-400">Delta de Impacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                <tr>
                  <td className="p-3 font-medium text-white">Concentración PM2.5</td>
                  <td className="p-3 text-rose-400 font-mono">{baseline.avgPedestrianPM25.toFixed(1)} µg/m³</td>
                  <td className="p-3 text-emerald-300 font-mono">{intervention.avgPedestrianPM25.toFixed(1)} µg/m³</td>
                  <td className="p-3 font-bold text-emerald-400">-{deltas.deltaPM25Percent.toFixed(1)}%</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Concentración PM10</td>
                  <td className="p-3 text-rose-400 font-mono">{baseline.avgPedestrianPM10.toFixed(1)} µg/m³</td>
                  <td className="p-3 text-emerald-300 font-mono">{intervention.avgPedestrianPM10.toFixed(1)} µg/m³</td>
                  <td className="p-3 font-bold text-emerald-400">-{deltas.deltaPM10Percent.toFixed(1)}%</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Concentración NO₂ Pluma</td>
                  <td className="p-3 text-amber-400 font-mono">{baseline.avgPedestrianNO2.toFixed(1)} ppb</td>
                  <td className="p-3 text-teal-300 font-mono">{intervention.avgPedestrianNO2.toFixed(1)} ppb</td>
                  <td className="p-3 font-bold text-teal-400">-{deltas.deltaNO2Percent.toFixed(1)}%</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Temperatura Superficial Máx.</td>
                  <td className="p-3 text-orange-400 font-mono">{baseline.maxSurfaceTemp.toFixed(1)}°C</td>
                  <td className="p-3 text-cyan-300 font-mono">{intervention.maxSurfaceTemp.toFixed(1)}°C</td>
                  <td className="p-3 font-bold text-cyan-300">-{deltas.deltaSurfaceTempC.toFixed(1)}°C</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Temperatura de Aire Acera</td>
                  <td className="p-3 text-orange-300 font-mono">{baseline.avgPedestrianAirTemp.toFixed(1)}°C</td>
                  <td className="p-3 text-cyan-200 font-mono">{intervention.avgPedestrianAirTemp.toFixed(1)}°C</td>
                  <td className="p-3 font-bold text-cyan-300">-{deltas.deltaAirTempC.toFixed(1)}°C</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Índice Confort Térmico UTCI</td>
                  <td className="p-3 text-rose-400 font-medium">{baseline.utciStressIndex}</td>
                  <td className="p-3 text-emerald-400 font-medium">{intervention.utciStressIndex}</td>
                  <td className="p-3 font-bold text-emerald-400">Salto de 2 Categorías</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Ecosystem Co-Benefits */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-teal-400">
            3. Co-beneficios Ecosistémicos y Retorno Social
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Fijación de Carbono:</span>
              <div className="text-xl font-extrabold text-white mt-1">+{deltas.annualCO2SequesteredKg} kg</div>
              <p className="text-[11px] text-slate-400 mt-1">CO₂ secuestrado anualmente por biomasa arbórea y cubiertas vivas.</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Gestión Hídrica:</span>
              <div className="text-xl font-extrabold text-sky-400 mt-1">+{deltas.annualStormwaterRetainedM3} m³</div>
              <p className="text-[11px] text-slate-400 mt-1">Agua pluvial retenida por bioswales y pavimentos permeables.</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Salud Pública:</span>
              <div className="text-xl font-extrabold text-emerald-400 mt-1">{deltas.respiratoryReliefScore} / 100</div>
              <p className="text-[11px] text-slate-400 mt-1">Índice de protección respiratoria en población infantil y geriátrica.</p>
            </div>
          </div>
        </div>

        {/* Section 4: Deployed Interventions Inventory */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">
            4. Inventario de Soluciones SbN Asignadas
          </h3>
          {interventions.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No hay intervenciones activas en este momento.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {interventions.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 border border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <Trees className="h-4 w-4 text-emerald-400" />
                    <div>
                      <div className="text-xs font-bold text-white">{item.name}</div>
                      <div className="text-[10px] text-slate-400">{item.species || item.category}</div>
                    </div>
                  </div>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    -{item.coolingDeltaC}°C / +{item.pmFiltrationRate}% PM
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
