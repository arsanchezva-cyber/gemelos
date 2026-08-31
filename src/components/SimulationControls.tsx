import React from 'react';
import { EnvironmentalParams } from '../types';
import { PRESET_SCENARIOS } from '../data/natureSolutions';
import { 
  Sliders, 
  Car, 
  Sun, 
  Wind, 
  Building2, 
  Thermometer, 
  Clock, 
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface SimulationControlsProps {
  params: EnvironmentalParams;
  onChangeParams: (newParams: Partial<EnvironmentalParams>) => void;
  onResetParams: () => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  params,
  onChangeParams,
  onResetParams
}) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md">
      
      {/* Header & Presets */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">Parámetros Ambientales & Geometría</h3>
        </div>
        <button
          onClick={onResetParams}
          className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-200 transition-colors"
          title="Restablecer valores por defecto"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Restablecer</span>
        </button>
      </div>

      {/* Preset Scenarios Selector */}
      <div className="mt-3">
        <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Escenarios Típicos Predefinidos:
        </span>
        <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
          {PRESET_SCENARIOS.map(sc => (
            <button
              key={sc.id}
              onClick={() => onChangeParams(sc.params)}
              className="group flex flex-col rounded-xl border border-slate-800 bg-slate-950/60 p-2 text-left transition-all hover:border-emerald-500/50 hover:bg-slate-900"
            >
              <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-300">
                {sc.name}
              </span>
              <span className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">
                {sc.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Control Sliders Grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        
        {/* Traffic Volume */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Car className="h-3.5 w-3.5 text-rose-400" />
              Flujo Vehicular
            </span>
            <span className="font-mono font-bold text-rose-400">{params.trafficVolume} veh/h</span>
          </div>
          <input
            type="range"
            min={200}
            max={3000}
            step={100}
            value={params.trafficVolume}
            onChange={(e) => onChangeParams({ trafficVolume: Number(e.target.value) })}
            className="mt-2.5 w-full accent-rose-500 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>200 (Peatonal)</span>
            <span>1500 (Medio)</span>
            <span>3000 (Avenida)</span>
          </div>
        </div>

        {/* Ambient Temperature */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Thermometer className="h-3.5 w-3.5 text-orange-400" />
              Temperatura Ambiente
            </span>
            <span className="font-mono font-bold text-orange-400">{params.ambientTemperature}°C</span>
          </div>
          <input
            type="range"
            min={20}
            max={46}
            step={1}
            value={params.ambientTemperature}
            onChange={(e) => onChangeParams({ ambientTemperature: Number(e.target.value) })}
            className="mt-2.5 w-full accent-orange-500 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>20°C (Templado)</span>
            <span>35°C (Cálido)</span>
            <span>46°C (Ola Extrema)</span>
          </div>
        </div>

        {/* Solar Radiation */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              Radiación Solar
            </span>
            <span className="font-mono font-bold text-amber-400">{params.solarRadiation} W/m²</span>
          </div>
          <input
            type="range"
            min={200}
            max={1100}
            step={50}
            value={params.solarRadiation}
            onChange={(e) => onChangeParams({ solarRadiation: Number(e.target.value) })}
            className="mt-2.5 w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>200 (Nublado)</span>
            <span>700 (Medio)</span>
            <span>1100 (Cenital)</span>
          </div>
        </div>

        {/* Wind Speed & Direction */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Wind className="h-3.5 w-3.5 text-sky-400" />
              Viento Atmosférico
            </span>
            <span className="font-mono font-bold text-sky-400">{params.windSpeed} m/s</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={10.0}
            step={0.5}
            value={params.windSpeed}
            onChange={(e) => onChangeParams({ windSpeed: Number(e.target.value) })}
            className="mt-2.5 w-full accent-sky-500 cursor-pointer"
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-400">Dirección al Cañón:</span>
            <button
              onClick={() => onChangeParams({
                windDirection: params.windDirection === 'perpendicular' ? 'parallel' : 'perpendicular'
              })}
              className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-sky-300 hover:bg-slate-700"
            >
              {params.windDirection === 'perpendicular' ? 'Perpendicular (Vórtice)' : 'Paralelo (Flujo libre)'}
            </button>
          </div>
        </div>

        {/* Canyon Aspect Ratio H/W */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Building2 className="h-3.5 w-3.5 text-indigo-400" />
              Geometría Cañón (H/W)
            </span>
            <span className="font-mono font-bold text-indigo-400">{params.canyonAspectRatio.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.6}
            max={2.4}
            step={0.1}
            value={params.canyonAspectRatio}
            onChange={(e) => onChangeParams({ canyonAspectRatio: Number(e.target.value) })}
            className="mt-2.5 w-full accent-indigo-500 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>0.6 (Abierto)</span>
            <span>1.2 (Típico)</span>
            <span>2.4 (Estrecho/Profundo)</span>
          </div>
        </div>

        {/* Time of Day */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Clock className="h-3.5 w-3.5 text-teal-400" />
              Hora Solar
            </span>
            <span className="font-mono font-bold text-teal-400">{params.timeOfDay}:00 hrs</span>
          </div>
          <input
            type="range"
            min={8}
            max={20}
            step={1}
            value={params.timeOfDay}
            onChange={(e) => onChangeParams({ timeOfDay: Number(e.target.value) })}
            className="mt-2.5 w-full accent-teal-500 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-400">
            <span>08:00 (Mañana)</span>
            <span>14:00 (Pico Cenital)</span>
            <span>20:00 (Atardecer)</span>
          </div>
        </div>

      </div>
    </div>
  );
};
