import React, { useState, useEffect } from 'react';
import { PresentationSlide } from '../types';
import { PRESENTATION_SLIDES } from '../data/presentationSlides';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  Volume2, 
  VolumeX, 
  FileText, 
  Layers, 
  Trees, 
  Wind, 
  Flame, 
  Cpu, 
  Activity, 
  MapPin, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles,
  TrendingDown,
  TrendingUp,
  Share2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PresentationModeProps {
  onSwitchToDigitalTwin: () => void;
  isNarrationEnabled: boolean;
  onToggleNarration: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  onSwitchToDigitalTwin,
  isNarrationEnabled,
  onToggleNarration
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isPlayingAuto, setIsPlayingAuto] = useState<boolean>(false);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const currentSlide = PRESENTATION_SLIDES[currentSlideIndex];

  // Voice narration using Web Speech API
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (!isNarrationEnabled) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (isNarrationEnabled) {
      speakText(`${currentSlide.title}. ${currentSlide.keyTakeaway}`);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, [currentSlideIndex, isNarrationEnabled]);

  // Auto-play slides timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isPlayingAuto) {
      timer = setInterval(() => {
        setCurrentSlideIndex((prev) => {
          if (prev >= PRESENTATION_SLIDES.length - 1) {
            setIsPlayingAuto(false);
            return prev;
          }
          return prev + 1;
        });
      }, 12000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlayingAuto]);

  const handleNext = () => {
    if (currentSlideIndex < PRESENTATION_SLIDES.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Slide Presentation Card Frame */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-10 shadow-2xl backdrop-blur-xl min-h-[640px] flex flex-col justify-between">
        
        {/* Background ambient aesthetic lighting */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        {/* Slide Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-8 items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 text-xs font-bold text-emerald-300">
              Diapositiva {currentSlide.id} de {PRESENTATION_SLIDES.length}
            </span>
            <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300">
              {currentSlide.badge}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                showSpeakerNotes
                  ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-200'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{showSpeakerNotes ? 'Ocultar Notas' : 'Notas del Orador'}</span>
            </button>

            <button
              onClick={onToggleNarration}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                isNarrationEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-200 animate-pulse'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {isNarrationEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{isNarrationEnabled ? 'Voz Activa' : 'Audio Silenciado'}</span>
            </button>
          </div>
        </div>

        {/* Slide Body Content */}
        <div className="relative z-10 my-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Titles & Bullets (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                {currentSlide.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base font-medium text-emerald-400">
                {currentSlide.subtitle}
              </p>

              {/* Key takeaway quote block */}
              <div className="mt-5 rounded-2xl border-l-4 border-emerald-400 bg-slate-950/60 p-4 backdrop-blur-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                  Principio Rector Clave:
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                  "{currentSlide.keyTakeaway}"
                </p>
              </div>

              {/* Bullets List */}
              <div className="mt-6 space-y-3.5">
                {currentSlide.bullets.map((b, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded-xl border border-slate-800/60 bg-slate-950/30 p-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-white">{b.title}</h4>
                        {b.highlight && (
                          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                            {b.highlight}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Diagram / Interactive Widget / Metrics (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-inner">
            
            {/* Dynamic Diagram Header */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs font-bold text-slate-200">
                  Modelo Conceptual & Evidencia Cuantitativa
                </span>
                <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              </div>

              {/* Dynamic Diagram Visualizer based on slide id */}
              <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/60 p-4">
                {currentSlide.diagramType === 'concept_flow' && (
                  <div className="w-full space-y-2.5 text-xs">
                    <div className="flex items-center justify-between rounded-lg bg-slate-950 p-2.5 border border-slate-800">
                      <span className="font-semibold text-rose-400">1. Diagnóstico Micro-CFD</span>
                      <span className="text-[10px] text-slate-400">Atrapamiento H/W & Vórtice</span>
                    </div>
                    <div className="text-center text-slate-500 text-xs">↓</div>
                    <div className="flex items-center justify-between rounded-lg bg-emerald-950/40 p-2.5 border border-emerald-500/40">
                      <span className="font-semibold text-emerald-300">2. Biofísica SbN Aplicada</span>
                      <span className="text-[10px] text-emerald-400">Canopia + Setos Escudo</span>
                    </div>
                    <div className="text-center text-slate-500 text-xs">↓</div>
                    <div className="flex items-center justify-between rounded-lg bg-cyan-950/40 p-2.5 border border-cyan-500/40">
                      <span className="font-semibold text-cyan-300">3. Protección Ciudadana</span>
                      <span className="text-[10px] text-cyan-400">-38% PM2.5 & -4.5°C UHI</span>
                    </div>
                  </div>
                )}

                {currentSlide.diagramType === 'street_canyon_cfd' && (
                  <div className="w-full space-y-2 text-center text-xs">
                    <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-slate-300">
                      <Wind className="h-6 w-6 text-sky-400 mx-auto mb-1 animate-pulse" />
                      <div className="font-bold text-white">Vórtice Cerrado en Cañón (H/W &gt; 1.5)</div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        El aire desciende por la acera derecha y recircula en bucle cerrado, concentrando PM2.5 en sotavento.
                      </div>
                    </div>
                  </div>
                )}

                {currentSlide.diagramType === 'digital_twin_arch' && (
                  <div className="w-full grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-slate-950 p-2 border border-slate-800 text-center">
                      <Cpu className="h-4 w-4 text-cyan-400 mx-auto mb-1" />
                      <div className="font-bold text-white text-[11px]">Motor CFD k-ε</div>
                      <div className="text-[9px] text-slate-400">Navier-Stokes microclimático</div>
                    </div>
                    <div className="rounded-lg bg-slate-950 p-2 border border-slate-800 text-center">
                      <Activity className="h-4 w-4 text-emerald-400 mx-auto mb-1" />
                      <div className="font-bold text-white text-[11px]">IoT Multicapa</div>
                      <div className="text-[9px] text-slate-400">Asimilación 1.5m respirable</div>
                    </div>
                  </div>
                )}

                {currentSlide.diagramType === 'sbn_portfolio' && (
                  <div className="w-full space-y-1.5 text-xs">
                    <div className="flex items-center justify-between rounded bg-slate-950 p-2 border border-slate-800">
                      <span className="text-emerald-400 font-semibold">🌳 Canopia Arbórea</span>
                      <span className="text-[10px] text-slate-300">Sombra + Dep. Seca</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-slate-950 p-2 border border-slate-800">
                      <span className="text-teal-400 font-semibold">🌿 Setos Bajos (1.8m)</span>
                      <span className="text-[10px] text-slate-300">Escudo Tubos Escape</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-slate-950 p-2 border border-slate-800">
                      <span className="text-cyan-400 font-semibold">🧱 Pavimentos Fríos</span>
                      <span className="text-[10px] text-slate-300">Albedo &gt; 0.45</span>
                    </div>
                  </div>
                )}

                {currentSlide.diagramType === 'metrics_matrix' && (
                  <div className="w-full grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-emerald-950/60 p-2.5 border border-emerald-500/40">
                      <div className="text-lg font-extrabold text-emerald-400">-38.4%</div>
                      <div className="text-[10px] text-slate-300">PM2.5 en Acera</div>
                    </div>
                    <div className="rounded-lg bg-cyan-950/60 p-2.5 border border-cyan-500/40">
                      <div className="text-lg font-extrabold text-cyan-300">-14.6°C</div>
                      <div className="text-[10px] text-slate-300">Pico Superficial</div>
                    </div>
                  </div>
                )}

                {currentSlide.diagramType === 'policy_roadmap' && (
                  <div className="w-full space-y-1.5 text-[11px]">
                    <div className="flex items-center gap-2 text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Año 1: Gemelo digital y zonificación crítica</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Año 2: Ordenanza bioclimática y pilotos SbN</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Año 3-5: Red de corredores verdes metropolitanos</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Slide Highlight Metrics */}
              {currentSlide.metrics && (
                <div className="mt-4 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Indicadores Clave Cuantificados:
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                    {currentSlide.metrics.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between rounded-xl bg-slate-950/90 p-2.5 border border-slate-800">
                        <div>
                          <div className="text-[11px] font-medium text-slate-300">{m.label}</div>
                          <div className="text-[9px] text-slate-400">{m.sublabel}</div>
                        </div>
                        <div className={`text-sm font-extrabold ${m.color}`}>
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Jump to Interactive Simulator Button */}
            <div className="mt-5 pt-3 border-t border-slate-800">
              <button
                onClick={onSwitchToDigitalTwin}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:opacity-95"
              >
                <Layers className="h-4 w-4" />
                <span>Interactuar en el Simulador 2.5D</span>
              </button>
            </div>

          </div>

        </div>

        {/* Speaker Notes Drawer if toggled */}
        {showSpeakerNotes && (
          <div className="relative z-10 mt-3 rounded-2xl border border-indigo-500/30 bg-indigo-950/30 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold mb-1">
              <FileText className="h-3.5 w-3.5" />
              <span>Notas del Orador / Guion de Ponencia:</span>
            </div>
            <p className="text-xs text-indigo-200/90 leading-relaxed">
              {currentSlide.speakerNotes}
            </p>
          </div>
        )}

        {/* Slide Footer Navigation Bar */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          
          {/* Thumbnails indicator dots */}
          <div className="flex items-center gap-1.5">
            {PRESENTATION_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlideIndex(idx)}
                title={`Ir a diapositiva ${s.id}: ${s.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlideIndex 
                    ? 'w-8 bg-emerald-400' 
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Player controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlayingAuto(!isPlayingAuto)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
            >
              {isPlayingAuto ? <Pause className="h-3.5 w-3.5 text-amber-400" /> : <Play className="h-3.5 w-3.5 text-emerald-400" />}
              <span>{isPlayingAuto ? 'Pausar' : 'Auto-Play'}</span>
            </button>

            <button
              onClick={handlePrev}
              disabled={currentSlideIndex === 0}
              className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-all hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <button
              onClick={handleNext}
              className="flex items-center gap-1 rounded-xl bg-emerald-500 px-4 py-1.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition-all hover:bg-emerald-400"
            >
              <span>{currentSlideIndex === PRESENTATION_SLIDES.length - 1 ? 'Finalizar' : 'Siguiente'}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
