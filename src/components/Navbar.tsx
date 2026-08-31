import React from 'react';
import { 
  Presentation, 
  Layers, 
  BookOpen, 
  Sparkles, 
  FileText, 
  Flame, 
  Wind, 
  Trees, 
  Download, 
  Volume2, 
  VolumeX, 
  Maximize, 
  RotateCcw,
  Sliders
} from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  currentMode: ViewMode;
  onSelectMode: (mode: ViewMode) => void;
  activeInterventionsCount: number;
  onResetInterventions: () => void;
  isNarrationEnabled: boolean;
  onToggleNarration: () => void;
  onOpenReport: () => void;
  onOpenAIStrategist: () => void;
  isComparing: boolean;
  onToggleCompare: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentMode,
  onSelectMode,
  activeInterventionsCount,
  onResetInterventions,
  isNarrationEnabled,
  onToggleNarration,
  onOpenReport,
  onOpenAIStrategist,
  isComparing,
  onToggleCompare
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 shadow-lg shadow-emerald-500/20 ring-1 ring-white/20">
            <Trees className="h-5 w-5 text-white" />
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-slate-950 ring-2 ring-slate-950">
              µ
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-white sm:text-base">
                AeroMicro<span className="text-emerald-400">Twin</span>
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Microescala & SbN
              </span>
            </div>
            <p className="hidden text-xs text-slate-400 sm:block">
              Gemelo Digital de Calidad del Aire, Microclima y Soluciones en Naturaleza
            </p>
          </div>
        </div>

        {/* View Mode Navigation Tabs */}
        <nav className="flex items-center rounded-xl border border-slate-800 bg-slate-900/90 p-1 shadow-inner">
          <button
            id="nav-btn-presentation"
            onClick={() => onSelectMode('presentation')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              currentMode === 'presentation'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Presentation className="h-4 w-4" />
            <span className="hidden md:inline">Presentación</span>
          </button>

          <button
            id="nav-btn-digital-twin"
            onClick={() => onSelectMode('digital_twin')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              currentMode === 'digital_twin'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Simulador 2.5D</span>
            {activeInterventionsCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-400 px-1 text-[10px] font-bold text-slate-950">
                {activeInterventionsCount}
              </span>
            )}
          </button>

          <button
            id="nav-btn-catalog"
            onClick={() => onSelectMode('catalog')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              currentMode === 'catalog'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden md:inline">Catálogo SbN</span>
          </button>

          <button
            id="nav-btn-ai-strategist"
            onClick={() => onSelectMode('ai_strategist')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              currentMode === 'ai_strategist'
                ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white shadow-md shadow-indigo-500/25'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <span className="hidden md:inline">Estratega IA</span>
          </button>

          <button
            id="nav-btn-report"
            onClick={() => onSelectMode('report')}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              currentMode === 'report'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span className="hidden md:inline">Reporte</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {currentMode === 'digital_twin' && (
            <button
              id="btn-toggle-compare"
              onClick={onToggleCompare}
              title="Comparar Escenario Base vs Intervención SbN"
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                isComparing
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">{isComparing ? 'Modo Split Activo' : 'Comparar Base'}</span>
            </button>
          )}

          <button
            id="btn-toggle-narration"
            onClick={onToggleNarration}
            title={isNarrationEnabled ? 'Desactivar audio narrador' : 'Activar audio narrador de voz'}
            className={`rounded-lg border p-2 text-xs transition-all ${
              isNarrationEnabled 
                ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300' 
                : 'border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {isNarrationEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            id="btn-quick-ai"
            onClick={onOpenAIStrategist}
            className="flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/30"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span className="hidden sm:inline">Diagnóstico IA</span>
          </button>
        </div>
      </div>
    </header>
  );
};
