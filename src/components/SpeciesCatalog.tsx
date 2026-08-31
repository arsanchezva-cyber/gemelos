import React, { useState } from 'react';
import { BOTANICAL_SPECIES_DATABASE, SBN_CATALOG_ITEMS } from '../data/natureSolutions';
import { PlantSpeciesDetail } from '../types';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Trees, 
  Shield, 
  Droplets, 
  Sparkles, 
  Layers, 
  Leaf, 
  Check, 
  Info,
  Thermometer,
  Wind
} from 'lucide-react';

export const SpeciesCatalog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedSpecies, setSelectedSpecies] = useState<PlantSpeciesDetail>(BOTANICAL_SPECIES_DATABASE[0]);

  const filteredSpecies = BOTANICAL_SPECIES_DATABASE.filter(sp => {
    const matchesSearch = sp.commonName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sp.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sp.family.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedFilter === 'all') return matchesSearch;
    return matchesSearch && sp.type.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Catalog Header Banner */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-emerald-950/50 via-slate-900 to-slate-950 p-6 sm:p-8 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Catálogo Técnico de Soluciones Basadas en la Naturaleza (SbN)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Guía botánica y físico-aerodinámica de especies vegetales para biofiltración de PM2.5, absorción de NO₂ y refrigeración microclimática.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 backdrop-blur-md">
        
        {/* Search Input */}
        <div className="relative min-w-[240px] flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por especie común o científica (ej. Platanus, Celtis, Ligustrum)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-slate-950/80 py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedFilter === 'all'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            Todas ({BOTANICAL_SPECIES_DATABASE.length})
          </button>
          <button
            onClick={() => setSelectedFilter('árbol')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedFilter === 'árbol'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            Árboles de Canopia
          </button>
          <button
            onClick={() => setSelectedFilter('arbusto')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedFilter === 'arbusto'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            Setos & Barreras
          </button>
          <button
            onClick={() => setSelectedFilter('trepador')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedFilter === 'trepador'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
            }`}
          >
            Fachadas Verdes
          </button>
        </div>

      </div>

      {/* Main Grid: Species Cards (Left 7 cols) & Selected Detail HUD (Right 5 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* Left Species Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filteredSpecies.map(sp => {
            const isSelected = sp.id === selectedSpecies.id;
            return (
              <div
                key={sp.id}
                onClick={() => setSelectedSpecies(sp)}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-950/30 shadow-xl shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="rounded bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      {sp.type}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-white">{sp.commonName}</h3>
                    <p className="text-xs italic text-slate-400">{sp.scientificName}</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-800 text-emerald-400">
                    <Trees className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">Índice Foliar (LAI):</span>
                    <span className="font-bold text-white">{sp.lai} m²/m²</span>
                  </div>
                  <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">Vel. Deposición:</span>
                    <span className="font-bold text-emerald-400">{sp.pmDepositionVelocity}</span>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                  {sp.keyTrait}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Deep Profile Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md flex flex-col justify-between">
          
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                  Ficha Técnica Botánica & Biofísica
                </span>
                <h3 className="text-lg font-bold text-white">{selectedSpecies.commonName}</h3>
                <p className="text-xs italic text-slate-400">{selectedSpecies.scientificName} ({selectedSpecies.family})</p>
              </div>
              <span className="rounded-xl bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
                {selectedSpecies.type}
              </span>
            </div>

            {/* Trait Deep Specs Grid */}
            <div className="mt-4 space-y-3 text-xs">
              
              <div className="rounded-xl bg-slate-950/60 p-3 border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Mecanismo Biomecánico de Captura de PM:
                </span>
                <p className="mt-1 text-slate-200 leading-relaxed font-medium">
                  {selectedSpecies.keyTrait}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-slate-950/60 p-2.5 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                    <Thermometer className="h-3.5 w-3.5 text-orange-400" />
                    <span>Capacidad de Enfriamiento:</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-white">
                    {selectedSpecies.coolingCapacity}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950/60 p-2.5 border border-slate-800">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px]">
                    <Droplets className="h-3.5 w-3.5 text-sky-400" />
                    <span>Demanda Hídrica:</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-sky-300">
                    {selectedSpecies.waterNeed}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-slate-950/60 p-2.5 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Riesgo Emisión BVOCs:</span>
                  <span className="text-xs font-bold text-emerald-400">
                    {selectedSpecies.bvocEmissionRisk} (Bajo Ozono)
                  </span>
                </div>

                <div className="rounded-xl bg-slate-950/60 p-2.5 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Alergenicidad Polen:</span>
                  <span className="text-xs font-bold text-slate-200">
                    {selectedSpecies.pollenAllergenicIndex}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950/60 p-3 border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Ubicación Urbana Ideal:
                </span>
                <p className="mt-1 text-slate-300 leading-relaxed">
                  {selectedSpecies.idealApplication}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                <div>Altura Máxima: <strong className="text-white">{selectedSpecies.maxHeightM}m</strong></div>
                <div>Diámetro de Copa: <strong className="text-white">{selectedSpecies.crownDiameterM}m</strong></div>
              </div>

            </div>
          </div>

          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-center text-xs text-emerald-300">
            ✓ Especie recomendada por el panel de bioingeniería urbana para cañones de tráfico.
          </div>

        </div>

      </div>

    </div>
  );
};
