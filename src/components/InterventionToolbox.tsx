import React from 'react';
import { InterventionItem, InterventionType } from '../types';
import { SBN_CATALOG_ITEMS } from '../data/natureSolutions';
import { 
  Trees, 
  Shield, 
  Layers, 
  Sparkles, 
  Droplets, 
  Check, 
  Plus, 
  Trash2, 
  Zap, 
  Leaf
} from 'lucide-react';

interface InterventionToolboxProps {
  activeInterventions: InterventionItem[];
  onToggleIntervention: (type: InterventionType) => void;
  onApplyPresetBundle: (bundleName: 'max_air' | 'max_cool' | 'complete_resilience') => void;
  onClearAll: () => void;
}

export const InterventionToolbox: React.FC<InterventionToolboxProps> = ({
  activeInterventions,
  onToggleIntervention,
  onApplyPresetBundle,
  onClearAll
}) => {
  const isTypeActive = (type: InterventionType) => {
    return activeInterventions.some(i => i.type === type);
  };

  const getCategoryIcon = (type: InterventionType) => {
    switch (type) {
      case 'canopy_tree':
        return <Trees className="h-4 w-4 text-emerald-400" />;
      case 'hedge_barrier':
        return <Shield className="h-4 w-4 text-teal-400" />;
      case 'green_facade':
        return <Layers className="h-4 w-4 text-lime-400" />;
      case 'green_roof':
        return <Leaf className="h-4 w-4 text-green-400" />;
      case 'miyawaki_forest':
        return <Sparkles className="h-4 w-4 text-emerald-300" />;
      case 'cool_pavement':
        return <Zap className="h-4 w-4 text-cyan-400" />;
      case 'bioswale_water':
        return <Droplets className="h-4 w-4 text-sky-400" />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md">
      
      {/* Header & Quick Bundles */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Trees className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">
            Caja de Herramientas SbN (Soluciones Basadas en la Naturaleza)
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          {activeInterventions.length > 0 && (
            <button
              onClick={onClearAll}
              className="flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
            >
              <Trash2 className="h-3 w-3" />
              <span>Limpiar Todo</span>
            </button>
          )}
        </div>
      </div>

      {/* Strategy Bundles */}
      <div className="mt-3">
        <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Estrategias Rápidas Integrales:
        </span>
        <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            onClick={() => onApplyPresetBundle('max_air')}
            className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-2.5 text-left transition-all hover:border-emerald-400 hover:bg-emerald-950/60"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-200">Máxima Descontaminación</div>
              <div className="text-[10px] text-slate-400">Canopia porosa + Setos bajos 1.8m + Muros</div>
            </div>
          </button>

          <button
            onClick={() => onApplyPresetBundle('max_cool')}
            className="flex items-center gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-2.5 text-left transition-all hover:border-cyan-400 hover:bg-cyan-950/60"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-cyan-200">Anti-Isla de Calor (UHI)</div>
              <div className="text-[10px] text-slate-400">Pavimento Frío + Techos Vivos + Árboles</div>
            </div>
          </button>

          <button
            onClick={() => onApplyPresetBundle('complete_resilience')}
            className="flex items-center gap-2.5 rounded-xl border border-teal-500/30 bg-teal-950/30 p-2.5 text-left transition-all hover:border-teal-400 hover:bg-teal-950/60"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/20 text-teal-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-teal-200">Resiliencia Bioclimática Total</div>
              <div className="text-[10px] text-slate-400">Intervención de 360° en calzada y envolvente</div>
            </div>
          </button>
        </div>
      </div>

      {/* Individual SbN Interventions Selector Grid */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {SBN_CATALOG_ITEMS.map(item => {
          const active = isTypeActive(item.type);
          return (
            <div
              key={item.type}
              className={`relative flex flex-col justify-between rounded-xl border p-3 transition-all ${
                active 
                  ? 'border-emerald-500 bg-emerald-950/40 shadow-lg shadow-emerald-500/10' 
                  : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(item.type)}
                    <span className="text-xs font-bold text-white line-clamp-1">{item.name}</span>
                  </div>
                  {active && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-slate-950">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <p className="mt-1 text-[11px] text-slate-400 line-clamp-1">{item.species}</p>

                {/* Key Metrics Chips */}
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px]">
                  <div className="rounded bg-slate-900 p-1 border border-slate-800">
                    <span className="text-slate-400 block text-[9px]">Captura PM:</span>
                    <span className="font-bold text-emerald-400">+{item.pmFiltrationRate}%</span>
                  </div>
                  <div className="rounded bg-slate-900 p-1 border border-slate-800">
                    <span className="text-slate-400 block text-[9px]">Enfriamiento:</span>
                    <span className="font-bold text-cyan-300">-{item.coolingDeltaC}°C</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onToggleIntervention(item.type)}
                className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                }`}
              >
                {active ? (
                  <>
                    <Trash2 className="h-3 w-3" />
                    <span>Retirar del Gemelo</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3 w-3" />
                    <span>Desplegar en Gemelo</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
