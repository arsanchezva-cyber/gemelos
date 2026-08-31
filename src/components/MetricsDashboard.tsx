import React from 'react';
import { SimulationResultMetrics } from '../types';
import { 
  TrendingDown, 
  TrendingUp, 
  Thermometer, 
  Activity, 
  Leaf, 
  Droplets, 
  HeartPulse, 
  ShieldCheck,
  Zap
} from 'lucide-react';

interface MetricsDashboardProps {
  metrics: SimulationResultMetrics;
}

export const MetricsDashboard: React.FC<MetricsDashboardProps> = ({ metrics }) => {
  const { baseline, intervention, deltas } = metrics;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">
            Panel de Impacto Cuantitativo (Base vs SbN Optimizado)
          </h3>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
          Telemetría a Microescala
        </span>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        
        {/* PM2.5 Peatonal */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">PM2.5 (1.5m)</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-white">
              {intervention.avgPedestrianPM25.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400">µg/m³</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-slate-400">Base: {baseline.avgPedestrianPM25.toFixed(1)}</span>
            <span className="flex items-center font-bold text-emerald-400">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {deltas.deltaPM25Percent.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* PM10 Partículas */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">PM10 (Peatonal)</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-white">
              {intervention.avgPedestrianPM10.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400">µg/m³</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-slate-400">Base: {baseline.avgPedestrianPM10.toFixed(1)}</span>
            <span className="flex items-center font-bold text-emerald-400">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {deltas.deltaPM10Percent.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* NO2 Gas */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">NO₂ Pluma Gas</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-white">
              {intervention.avgPedestrianNO2.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400">ppb</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-slate-400">Base: {baseline.avgPedestrianNO2.toFixed(1)}</span>
            <span className="flex items-center font-bold text-teal-400">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {deltas.deltaNO2Percent.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Temperatura Superficial */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">T. Superficial Máx.</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-orange-400">
              {intervention.maxSurfaceTemp.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400">°C</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-slate-400">Base: {baseline.maxSurfaceTemp.toFixed(1)}°</span>
            <span className="flex items-center font-bold text-cyan-300">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {deltas.deltaSurfaceTempC.toFixed(1)}°C
            </span>
          </div>
        </div>

        {/* Temperatura de Aire Peatonal */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">T. Aire Acera</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-cyan-300">
              {intervention.avgPedestrianAirTemp.toFixed(1)}
            </span>
            <span className="text-[10px] text-slate-400">°C</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-slate-400">Base: {baseline.avgPedestrianAirTemp.toFixed(1)}°</span>
            <span className="flex items-center font-bold text-cyan-300">
              <TrendingDown className="h-3 w-3 mr-0.5" />
              {deltas.deltaAirTempC.toFixed(1)}°C
            </span>
          </div>
        </div>

        {/* UTCI Confort Térmico */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
          <div className="text-[11px] font-semibold text-slate-400">Estrés Térmico (UTCI)</div>
          <div className="mt-1 text-xs font-bold text-emerald-300 line-clamp-1">
            {intervention.utciStressIndex}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px]">
            <span className="text-rose-400 line-clamp-1">{baseline.utciStressIndex}</span>
            <span className="font-bold text-emerald-400">✓ Mejorado</span>
          </div>
        </div>

      </div>

      {/* Co-benefits footer metrics */}
      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 border-t border-slate-800/80 pt-3">
        <div className="flex items-center gap-3 rounded-xl bg-slate-950/40 p-2.5 border border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <Leaf className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">
              +{deltas.annualCO2SequesteredKg} kg CO₂ / año
            </div>
            <div className="text-[10px] text-slate-400">Secuestro de carbono en biomasa</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-950/40 p-2.5 border border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
            <Droplets className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">
              +{deltas.annualStormwaterRetainedM3} m³ / año
            </div>
            <div className="text-[10px] text-slate-400">Retención de escorrentía pluvial</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-slate-950/40 p-2.5 border border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400">
            <HeartPulse className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">
              {deltas.respiratoryReliefScore} / 100 Índice de Salud
            </div>
            <div className="text-[10px] text-slate-400">Protección pediátrica y tercera edad</div>
          </div>
        </div>
      </div>
    </div>
  );
};
