import React, { useRef, useEffect, useState } from 'react';
import { 
  EnvironmentalParams, 
  InterventionItem, 
  SensorProbe, 
  SimulationLayer, 
  SimulationResultMetrics 
} from '../types';
import { 
  Eye, 
  Layers, 
  Wind, 
  Flame, 
  Trees, 
  Radio, 
  Maximize2, 
  Activity, 
  Info,
  Sparkles,
  Droplets,
  Volume2
} from 'lucide-react';

interface DigitalTwinCanvasProps {
  params: EnvironmentalParams;
  interventions: InterventionItem[];
  onAddIntervention: (type: InterventionItem['type'], zone: InterventionItem['zone']) => void;
  onRemoveIntervention: (id: string) => void;
  simulationLayer: SimulationLayer;
  onSelectLayer: (layer: SimulationLayer) => void;
  metrics: SimulationResultMetrics;
  isComparing: boolean;
  onSelectProbe?: (probe: SensorProbe) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
  type: 'pm25' | 'pm10' | 'no2' | 'cooling_mist';
  alpha: number;
}

export const DigitalTwinCanvas: React.FC<DigitalTwinCanvasProps> = ({
  params,
  interventions,
  onAddIntervention,
  onRemoveIntervention,
  simulationLayer,
  onSelectLayer,
  metrics,
  isComparing,
  onSelectProbe
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [selectedProbeId, setSelectedProbeId] = useState<string>('probe-leeward');
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [compareSplit, setCompareSplit] = useState<number>(50); // percentage for split slider

  // Built-in fixed virtual IoT probes
  const probes: SensorProbe[] = [
    {
      id: 'probe-leeward',
      name: 'Sensor 01: Acera Sotavento (Crítica)',
      zone: 'Acera Izquierda (1.5m Peatonal)',
      height: 1.5,
      x: 23,
      y: 78,
      readings: {
        pm25: isComparing ? metrics.baseline.avgPedestrianPM25 : metrics.intervention.avgPedestrianPM25,
        pm10: isComparing ? metrics.baseline.avgPedestrianPM10 : metrics.intervention.avgPedestrianPM10,
        no2: isComparing ? metrics.baseline.avgPedestrianNO2 : metrics.intervention.avgPedestrianNO2,
        tAir: isComparing ? metrics.baseline.avgPedestrianAirTemp : metrics.intervention.avgPedestrianAirTemp,
        tSurface: isComparing ? metrics.baseline.maxSurfaceTemp : metrics.intervention.maxSurfaceTemp - 6.5,
        utci: isComparing ? 39.8 : 31.4,
        utciCategory: isComparing ? 'Estrés Térmico Fuerte' : 'Confort Térmico Moderado',
        windSpeed: 0.8
      }
    },
    {
      id: 'probe-roadway',
      name: 'Sensor 02: Calzada Central',
      zone: 'Eje Vehicular (0.8m Emisión)',
      height: 0.8,
      x: 50,
      y: 84,
      readings: {
        pm25: isComparing ? metrics.baseline.avgPedestrianPM25 * 1.3 : metrics.intervention.avgPedestrianPM25 * 1.1,
        pm10: isComparing ? metrics.baseline.avgPedestrianPM10 * 1.4 : metrics.intervention.avgPedestrianPM10 * 1.15,
        no2: isComparing ? metrics.baseline.avgPedestrianNO2 * 1.5 : metrics.intervention.avgPedestrianNO2 * 1.2,
        tAir: isComparing ? params.ambientTemperature + 3.2 : params.ambientTemperature + 0.8,
        tSurface: isComparing ? params.ambientTemperature + 18.5 : params.ambientTemperature + 6.2,
        utci: isComparing ? 42.5 : 34.8,
        utciCategory: isComparing ? 'Estrés Térmico Muy Fuerte' : 'Estrés Moderado',
        windSpeed: 1.2
      }
    },
    {
      id: 'probe-windward',
      name: 'Sensor 03: Acera Barlovento',
      zone: 'Acera Derecha (1.5m Peatonal)',
      height: 1.5,
      x: 77,
      y: 78,
      readings: {
        pm25: isComparing ? metrics.baseline.avgPedestrianPM25 * 0.7 : metrics.intervention.avgPedestrianPM25 * 0.65,
        pm10: isComparing ? metrics.baseline.avgPedestrianPM10 * 0.75 : metrics.intervention.avgPedestrianPM10 * 0.68,
        no2: isComparing ? metrics.baseline.avgPedestrianNO2 * 0.65 : metrics.intervention.avgPedestrianNO2 * 0.6,
        tAir: isComparing ? params.ambientTemperature + 1.2 : params.ambientTemperature - 1.8,
        tSurface: isComparing ? params.ambientTemperature + 12.0 : params.ambientTemperature + 3.0,
        utci: isComparing ? 36.5 : 29.8,
        utciCategory: isComparing ? 'Estrés Fuerte' : 'Confortable',
        windSpeed: 1.6
      }
    },
    {
      id: 'probe-roof',
      name: 'Sensor 04: Azotea & Capa Libre',
      zone: 'Límite Superior Cañón (15m)',
      height: 15,
      x: 82,
      y: 22,
      readings: {
        pm25: 14.2,
        pm10: 22.0,
        no2: 12.5,
        tAir: params.ambientTemperature,
        tSurface: interventions.some(i => i.type === 'green_roof') ? params.ambientTemperature + 2.0 : params.ambientTemperature + 16.0,
        utci: 32.0,
        utciCategory: 'Exposición Solar Directa',
        windSpeed: params.windSpeed
      }
    }
  ];

  const selectedProbe = probes.find(p => p.id === selectedProbeId) || probes[0];

  // Helper check for active interventions by category
  const hasCanopyTrees = interventions.some(i => i.type === 'canopy_tree');
  const hasHedges = interventions.some(i => i.type === 'hedge_barrier');
  const hasGreenFacades = interventions.some(i => i.type === 'green_facade');
  const hasGreenRoofs = interventions.some(i => i.type === 'green_roof');
  const hasMiyawaki = interventions.some(i => i.type === 'miyawaki_forest');
  const hasCoolPavement = interventions.some(i => i.type === 'cool_pavement');
  const hasBioswale = interventions.some(i => i.type === 'bioswale_water');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = Math.min(540, Math.max(380, width * 0.52)));

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = Math.min(540, Math.max(380, width * 0.52));
    };

    window.addEventListener('resize', handleResize);

    // Initialize particles
    particlesRef.current = [];

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.clearRect(0, 0, width, height);

      const canyonRatio = params.canyonAspectRatio; // 0.5 to 2.5
      const buildingWidth = width * 0.22;
      const buildingHeight = Math.min(height * 0.75, height * 0.45 * canyonRatio);
      const groundY = height * 0.85;
      const roadStartX = buildingWidth;
      const roadEndX = width - buildingWidth;
      const roadWidth = roadEndX - roadStartX;

      // Draw Sky & Solar Lighting
      const hour = params.timeOfDay;
      const isNight = hour < 6 || hour > 20;
      const sunAngle = ((hour - 6) / 14) * Math.PI;
      const sunX = width * 0.5 + Math.cos(sunAngle + Math.PI) * (width * 0.4);
      const sunY = groundY - Math.sin(sunAngle) * (height * 0.65);

      const skyGradient = ctx.createLinearGradient(0, 0, 0, groundY);
      if (isNight) {
        skyGradient.addColorStop(0, '#030712');
        skyGradient.addColorStop(1, '#0f172a');
      } else {
        skyGradient.addColorStop(0, '#082f49');
        skyGradient.addColorStop(0.5, '#0c4a6e');
        skyGradient.addColorStop(1, '#1e293b');
      }
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, groundY);

      // Draw Sun if daytime
      if (!isNight && sunY < groundY - 20) {
        ctx.save();
        ctx.beginPath();
        const sunRad = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 40);
        sunRad.addColorStop(0, 'rgba(253, 224, 71, 0.9)');
        sunRad.addColorStop(0.3, 'rgba(251, 146, 60, 0.4)');
        sunRad.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = sunRad;
        ctx.arc(sunX, sunY, 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Wind Flow vectors over rooftops (Atmospheric Boundary Layer)
      const windSpeed = params.windSpeed;
      const windDirection = params.windDirection; // perpendicular forms vortex
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -frameCount * (windSpeed * 0.5);

      // Above rooftop streamlines
      for (let i = 0; i < 4; i++) {
        const streamY = 30 + i * 28;
        ctx.beginPath();
        ctx.moveTo(10, streamY);
        ctx.lineTo(width - 10, streamY);
        ctx.stroke();
      }
      ctx.restore();

      // Draw Street Canyon Vortex Eddy (Fluid Mechanics Cavity Flow)
      if (windDirection === 'perpendicular' && canyonRatio >= 0.8) {
        ctx.save();
        const vortexCenterX = roadStartX + roadWidth * 0.48;
        const vortexCenterY = groundY - buildingHeight * 0.52;
        const vortexRadiusX = roadWidth * 0.38;
        const vortexRadiusY = buildingHeight * 0.38;

        ctx.strokeStyle = 'rgba(14, 165, 233, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]);
        ctx.lineDashOffset = -frameCount * (windSpeed * 0.4);

        ctx.beginPath();
        ctx.ellipse(vortexCenterX, vortexCenterY, vortexRadiusX, vortexRadiusY, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(vortexCenterX, vortexCenterY, vortexRadiusX * 0.6, vortexRadiusY * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Arrow indicator on vortex
        ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.font = '10px monospace';
        ctx.fillText(`Vórtice Recirculación (H/W=${canyonRatio.toFixed(1)})`, vortexCenterX - 75, vortexCenterY - vortexRadiusY + 14);
        ctx.restore();
      }

      // Draw Left Building
      const leftBuildingTop = groundY - buildingHeight;
      ctx.save();
      // Base Building color
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, leftBuildingTop, buildingWidth, buildingHeight);

      // Left building windows grid
      ctx.fillStyle = '#0f172a';
      const windowRows = Math.floor(buildingHeight / 36);
      const windowCols = 3;
      for (let r = 0; r < windowRows; r++) {
        for (let c = 0; c < windowCols; c++) {
          const wx = 20 + c * (buildingWidth / 3.8);
          const wy = leftBuildingTop + 15 + r * 32;
          ctx.fillRect(wx, wy, 20, 18);
        }
      }

      // Green Facade on Left Building if active
      if (hasGreenFacades) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.5;
        ctx.fillRect(buildingWidth - 24, leftBuildingTop + 20, 22, buildingHeight - 30);
        
        // Draw leafy vines texture
        ctx.fillStyle = '#059669';
        for (let i = 0; i < 20; i++) {
          const vx = buildingWidth - 22 + (i % 3) * 6;
          const vy = leftBuildingTop + 30 + i * (buildingHeight / 24);
          ctx.beginPath();
          ctx.arc(vx, vy, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Green Roof on Left Building if active
      if (hasGreenRoofs) {
        ctx.fillStyle = '#059669';
        ctx.fillRect(0, leftBuildingTop - 10, buildingWidth, 10);
        ctx.fillStyle = '#34d399';
        for (let i = 0; i < 15; i++) {
          ctx.fillRect(i * 14, leftBuildingTop - 14, 8, 4);
        }
      }
      ctx.restore();

      // Draw Right Building
      const rightBuildingTop = groundY - buildingHeight * 0.95;
      const rightBuildingX = width - buildingWidth;
      ctx.save();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(rightBuildingX, rightBuildingTop, buildingWidth, buildingHeight * 0.95);

      // Right building windows
      ctx.fillStyle = '#0f172a';
      const rightRows = Math.floor((buildingHeight * 0.95) / 36);
      for (let r = 0; r < rightRows; r++) {
        for (let c = 0; c < windowCols; c++) {
          const wx = rightBuildingX + 20 + c * (buildingWidth / 3.8);
          const wy = rightBuildingTop + 15 + r * 32;
          ctx.fillRect(wx, wy, 20, 18);
        }
      }

      // Green Facade on Right Building if active
      if (hasGreenFacades) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.fillRect(rightBuildingX + 2, rightBuildingTop + 20, 20, (buildingHeight * 0.95) - 30);
      }

      // Green Roof on Right Building if active
      if (hasGreenRoofs) {
        ctx.fillStyle = '#059669';
        ctx.fillRect(rightBuildingX, rightBuildingTop - 10, buildingWidth, 10);
        ctx.fillStyle = '#34d399';
        for (let i = 0; i < 15; i++) {
          ctx.fillRect(rightBuildingX + i * 14, rightBuildingTop - 14, 8, 4);
        }
      }
      ctx.restore();

      // Draw Ground & Pavement
      ctx.save();
      const pavementGradient = ctx.createLinearGradient(0, groundY, 0, height);
      if (hasCoolPavement) {
        pavementGradient.addColorStop(0, '#475569'); // Lighter high-albedo pavement
        pavementGradient.addColorStop(1, '#334155');
      } else {
        pavementGradient.addColorStop(0, '#1e1b18'); // Dark hot asphalt
        pavementGradient.addColorStop(1, '#0f172a');
      }
      ctx.fillStyle = pavementGradient;
      ctx.fillRect(0, groundY, width, height - groundY);

      // Sidewalk curbs and markings
      const leftSidewalkWidth = roadWidth * 0.22;
      const rightSidewalkWidth = roadWidth * 0.22;
      const leftSidewalkEnd = roadStartX + leftSidewalkWidth;
      const rightSidewalkStart = roadEndX - rightSidewalkWidth;

      // Sidewalk concrete tiles
      ctx.fillStyle = '#334155';
      ctx.fillRect(roadStartX, groundY, leftSidewalkWidth, 12);
      ctx.fillRect(rightSidewalkStart, groundY, rightSidewalkWidth, 12);

      // Road lane dash lines
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.setLineDash([16, 16]);
      ctx.beginPath();
      ctx.moveTo(roadStartX + roadWidth * 0.5, groundY + 16);
      ctx.lineTo(roadStartX + roadWidth * 0.5, height - 10);
      ctx.stroke();
      ctx.restore();

      // Thermal Heatmap Layer Overlay (Infrared mode)
      if (simulationLayer === 'thermal' || simulationLayer === 'utci' || simulationLayer === 'all') {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        
        // Hot asphalt infrared glow if no cool pavement or shade
        if (!hasCoolPavement && !hasCanopyTrees) {
          const thermalRoad = ctx.createLinearGradient(0, groundY - 50, 0, groundY + 20);
          thermalRoad.addColorStop(0, 'rgba(239, 68, 68, 0)');
          thermalRoad.addColorStop(0.6, 'rgba(249, 115, 22, 0.25)');
          thermalRoad.addColorStop(1, 'rgba(239, 68, 68, 0.45)');
          ctx.fillStyle = thermalRoad;
          ctx.fillRect(leftSidewalkEnd, groundY - 60, rightSidewalkStart - leftSidewalkEnd, 70);
        } else if (hasCoolPavement || hasCanopyTrees) {
          // Cool thermal footprint
          const coolRoad = ctx.createLinearGradient(0, groundY - 40, 0, groundY + 20);
          coolRoad.addColorStop(0, 'rgba(16, 185, 129, 0)');
          coolRoad.addColorStop(1, 'rgba(14, 165, 233, 0.28)');
          ctx.fillStyle = coolRoad;
          ctx.fillRect(leftSidewalkEnd, groundY - 40, rightSidewalkStart - leftSidewalkEnd, 50);
        }

        // Leeward side trapped heat bubble vs ventilated side
        const leewardHeat = ctx.createRadialGradient(roadStartX + 40, groundY - 40, 10, roadStartX + 40, groundY - 40, 90);
        if (hasCanopyTrees || hasHedges) {
          leewardHeat.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
          leewardHeat.addColorStop(1, 'rgba(16, 185, 129, 0)');
        } else {
          leewardHeat.addColorStop(0, 'rgba(239, 68, 68, 0.35)');
          leewardHeat.addColorStop(1, 'rgba(239, 68, 68, 0)');
        }
        ctx.fillStyle = leewardHeat;
        ctx.fillRect(roadStartX - 20, groundY - 140, 160, 150);
        ctx.restore();
      }

      // Draw Bioswale / Central Water feature if active
      if (hasBioswale) {
        ctx.save();
        const medianX = roadStartX + roadWidth * 0.45;
        const medianW = roadWidth * 0.1;
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(medianX, groundY + 2, medianW, 14);
        
        // Reeds and wetland plants
        ctx.fillStyle = '#10b981';
        for (let i = 0; i < 8; i++) {
          ctx.fillRect(medianX + 4 + i * 4, groundY - 8, 2, 10);
        }
        // Evaporative mist particles
        ctx.fillStyle = 'rgba(186, 230, 253, 0.4)';
        for (let i = 0; i < 5; i++) {
          const mx = medianX + Math.sin(frameCount * 0.05 + i) * 12 + medianW / 2;
          const my = groundY - 12 - (frameCount * 0.8 + i * 8) % 30;
          ctx.beginPath();
          ctx.arc(mx, my, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Particle Emitters: Vehicles on Road (PM2.5, PM10, NO2)
      const trafficRate = Math.floor(params.trafficVolume / 350);
      if (frameCount % 4 === 0) {
        for (let i = 0; i < trafficRate; i++) {
          const laneOffset = (i % 2 === 0 ? 0.35 : 0.65) * roadWidth;
          const px = roadStartX + laneOffset + (Math.random() * 20 - 10);
          const py = groundY - 6;

          // Particle velocity influenced by canyon vortex
          let vx = (Math.random() - 0.5) * 0.8;
          let vy = -Math.random() * 1.5 - 0.5;

          if (windDirection === 'perpendicular') {
            // Skimming vortex pushes downward on right, upward and leftward on left
            if (px > roadStartX + roadWidth * 0.5) {
              vx -= 0.6;
              vy -= 0.3;
            } else {
              vx -= 0.4;
              vy -= 0.8; // Updraft near leeward wall
            }
          }

          particlesRef.current.push({
            x: px,
            y: py,
            vx,
            vy,
            age: 0,
            maxAge: 120 + Math.random() * 60,
            size: Math.random() * 3 + 2,
            type: Math.random() > 0.4 ? 'pm25' : 'no2',
            alpha: 0.85
          });
        }
      }

      // Update & Draw Particles with SbN Deposition Capture
      ctx.save();
      const updatedParticles: Particle[] = [];

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha = Math.max(0, 1 - p.age / p.maxAge);

        // Check if particle hits an intervention (Tree Canopy or Hedge)
        let captured = false;

        // Tree Canopy interception zone
        if (hasCanopyTrees) {
          const tree1X = leftSidewalkEnd - 20;
          const tree1Y = groundY - 65;
          const dist1 = Math.hypot(p.x - tree1X, p.y - tree1Y);
          if (dist1 < 36 && Math.random() < 0.08) {
            captured = true; // Captured by tree foliage
          }
        }

        // Low Hedge interception zone (1.5-2m)
        if (hasHedges) {
          if (p.y > groundY - 35 && p.y <= groundY) {
            if (Math.abs(p.x - leftSidewalkEnd) < 18 || Math.abs(p.x - rightSidewalkStart) < 18) {
              if (Math.random() < 0.12) {
                captured = true; // Captured by hedge barrier
              }
            }
          }
        }

        // Green facade capture
        if (hasGreenFacades) {
          if (p.x < buildingWidth + 12 && p.y > leftBuildingTop && p.y < groundY) {
            if (Math.random() < 0.09) captured = true;
          }
        }

        // Boundary containment
        if (p.x < buildingWidth || p.x > rightBuildingX) {
          p.vx *= -0.5; // Rebound off building walls
        }

        if (!captured && p.y > 20 && p.age < p.maxAge) {
          updatedParticles.push(p);

          // Draw Particle according to active layer
          if (simulationLayer === 'all' || (simulationLayer === 'pm25' && p.type === 'pm25') || (simulationLayer === 'no2' && p.type === 'no2')) {
            ctx.beginPath();
            if (p.type === 'pm25') {
              ctx.fillStyle = `rgba(244, 63, 94, ${p.alpha * 0.75})`; // Pink/Red particulate
            } else {
              ctx.fillStyle = `rgba(234, 179, 8, ${p.alpha * 0.65})`; // Yellow NO2 gas plume
            }
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      particlesRef.current = updatedParticles;
      ctx.restore();

      // Draw Low Hedges on Sidewalk edges if active
      if (hasHedges) {
        ctx.save();
        // Left Hedge
        ctx.fillStyle = '#047857';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(leftSidewalkEnd - 12, groundY - 26, 14, 26, [4, 4, 0, 0]);
        ctx.fill();
        ctx.stroke();

        // Right Hedge
        ctx.beginPath();
        ctx.roundRect(rightSidewalkStart - 2, groundY - 26, 14, 26, [4, 4, 0, 0]);
        ctx.fill();
        ctx.stroke();

        // Foliage detail
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(leftSidewalkEnd - 5, groundY - 22, 6, 0, Math.PI * 2);
        ctx.arc(rightSidewalkStart + 5, groundY - 22, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Miyawaki Microforest or Trees if active
      if (hasCanopyTrees || hasMiyawaki) {
        ctx.save();
        // Tree 1 on Left Sidewalk (Leeward)
        const t1X = roadStartX + leftSidewalkWidth * 0.45;
        const t1Y = groundY;
        const crownR = hasMiyawaki ? 42 : 34;

        // Tree Shadow on ground
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(t1X + 10, groundY + 4, crownR * 0.9, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Trunk
        ctx.fillStyle = '#78350f';
        ctx.fillRect(t1X - 3, t1Y - 60, 6, 60);

        // Foliage Crown (Layered for depth)
        const crownGrad = ctx.createRadialGradient(t1X - 8, t1Y - 70, 4, t1X, t1Y - 65, crownR);
        crownGrad.addColorStop(0, '#4ade80');
        crownGrad.addColorStop(0.6, '#15803d');
        crownGrad.addColorStop(1, '#14532d');
        ctx.fillStyle = crownGrad;
        ctx.beginPath();
        ctx.arc(t1X, t1Y - 65, crownR, 0, Math.PI * 2);
        ctx.fill();

        // Tree 2 on Right Sidewalk
        const t2X = rightSidewalkStart + rightSidewalkWidth * 0.55;
        const t2Y = groundY;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.ellipse(t2X + 10, groundY + 4, crownR * 0.85, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(t2X - 3, t2Y - 55, 6, 55);

        ctx.fillStyle = crownGrad;
        ctx.beginPath();
        ctx.arc(t2X, t2Y - 60, crownR * 0.9, 0, Math.PI * 2);
        ctx.fill();

        // Evapotranspiration cooling icon / ripple
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(t1X, t1Y - 65, crownR + Math.sin(frameCount * 0.08) * 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw Virtual Sensor Probes
      probes.forEach(probe => {
        const px = (probe.x / 100) * width;
        const py = (probe.y / 100) * height;
        const isSelected = probe.id === selectedProbeId;

        ctx.save();
        // Pulse ring
        ctx.strokeStyle = isSelected ? '#10b981' : 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.beginPath();
        ctx.arc(px, py, isSelected ? 12 + Math.sin(frameCount * 0.1) * 3 : 8, 0, Math.PI * 2);
        ctx.stroke();

        // Probe Core
        ctx.fillStyle = isSelected ? '#10b981' : '#0284c7';
        ctx.beginPath();
        ctx.arc(px, py, isSelected ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();

        // Probe tag
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(px - 18, py - 20, 36, 14);
        ctx.strokeStyle = isSelected ? '#10b981' : '#334155';
        ctx.strokeRect(px - 18, py - 20, 36, 14);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(probe.id.split('-')[1].toUpperCase().slice(0, 4), px, py - 10);
        ctx.restore();
      });

      // Split Screen Compare Divider if active
      if (isComparing) {
        const splitX = (compareSplit / 100) * width;
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(splitX, 0);
        ctx.lineTo(splitX, height);
        ctx.stroke();

        // Handle indicator
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(splitX, height / 2, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#022c22';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VS', splitX, height / 2 + 3);

        // Labels
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(10, 10, 130, 22);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('◄ Base (Sin SbN)', 16, 25);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(width - 160, 10, 150, 22);
        ctx.fillStyle = '#10b981';
        ctx.fillText('Con Soluciones SbN ►', width - 150, 25);
        ctx.restore();
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [params, interventions, simulationLayer, selectedProbeId, isComparing, compareSplit]);

  // Handle Canvas Click to select closest sensor probe
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    let closestProbe = probes[0];
    let minDistance = 9999;

    probes.forEach(probe => {
      const dist = Math.hypot(probe.x - clickX, probe.y - clickY);
      if (dist < minDistance) {
        minDistance = dist;
        closestProbe = probe;
      }
    });

    if (minDistance < 15) {
      setSelectedProbeId(closestProbe.id);
      if (onSelectProbe) {
        onSelectProbe(closestProbe);
      }
    }
  };

  return (
    <div className="relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-md overflow-hidden">
      
      {/* Simulation Top Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-semibold text-slate-200">
            Microscale CFD Mesh 0.5m³ (Capa Dosel Urbano)
          </span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-cyan-300">
            H/W: {params.canyonAspectRatio.toFixed(1)} | {params.trafficVolume} veh/h
          </span>
        </div>

        {/* Layer Filter Toggles */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-1">
          <button
            onClick={() => onSelectLayer('all')}
            className={`rounded px-2 py-1 text-[11px] font-medium transition-all ${
              simulationLayer === 'all' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Capas Totales
          </button>
          <button
            onClick={() => onSelectLayer('pm25')}
            className={`rounded px-2 py-1 text-[11px] font-medium transition-all ${
              simulationLayer === 'pm25' ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            PM2.5 / PM10
          </button>
          <button
            onClick={() => onSelectLayer('no2')}
            className={`rounded px-2 py-1 text-[11px] font-medium transition-all ${
              simulationLayer === 'no2' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            NO₂ Pluma
          </button>
          <button
            onClick={() => onSelectLayer('thermal')}
            className={`rounded px-2 py-1 text-[11px] font-medium transition-all ${
              simulationLayer === 'thermal' ? 'bg-orange-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Infrarrojo / UHI
          </button>
          <button
            onClick={() => onSelectLayer('wind')}
            className={`rounded px-2 py-1 text-[11px] font-medium transition-all ${
              simulationLayer === 'wind' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Vórtice Viento
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas Area */}
      <div className="relative w-full overflow-hidden bg-slate-950">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="w-full cursor-crosshair block"
        />

        {/* Legend floating box */}
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 rounded-xl border border-slate-800/80 bg-slate-950/85 p-2.5 backdrop-blur-md text-[11px]">
          <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Microfísica y Bio-Filtros
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span className="text-slate-300">PM2.5 en suspensión</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="text-slate-300">NO₂ gases vehiculares</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-300">Canopia & Bio-captura SbN</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            <span className="text-slate-300">Líneas de corriente / Vórtice</span>
          </div>
        </div>

        {/* Selected Sensor Probe Telemetry HUD */}
        <div className="absolute top-3 right-3 w-64 rounded-xl border border-slate-700/80 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
            <div className="flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-white">{selectedProbe.name}</span>
            </div>
            <span className="rounded bg-emerald-500/20 px-1 py-0.5 text-[9px] font-semibold text-emerald-300">
              h={selectedProbe.height}m
            </span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800">
              <span className="text-[10px] text-slate-400">PM2.5 (Peatonal)</span>
              <div className="text-sm font-extrabold text-rose-400">
                {selectedProbe.readings.pm25.toFixed(1)} <span className="text-[9px] text-slate-400 font-normal">µg/m³</span>
              </div>
            </div>

            <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800">
              <span className="text-[10px] text-slate-400">NO₂ Pluma</span>
              <div className="text-sm font-extrabold text-amber-400">
                {selectedProbe.readings.no2.toFixed(1)} <span className="text-[9px] text-slate-400 font-normal">ppb</span>
              </div>
            </div>

            <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800">
              <span className="text-[10px] text-slate-400">Temp. Aire</span>
              <div className="text-sm font-extrabold text-cyan-300">
                {selectedProbe.readings.tAir.toFixed(1)} <span className="text-[9px] text-slate-400 font-normal">°C</span>
              </div>
            </div>

            <div className="rounded-lg bg-slate-950/60 p-1.5 border border-slate-800">
              <span className="text-[10px] text-slate-400">Temp. Superficie</span>
              <div className="text-sm font-extrabold text-orange-400">
                {selectedProbe.readings.tSurface.toFixed(1)} <span className="text-[9px] text-slate-400 font-normal">°C</span>
              </div>
            </div>
          </div>

          {/* Confort Térmico UTCI */}
          <div className="mt-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30 p-1.5 text-center">
            <span className="text-[9px] font-semibold text-emerald-300">Índice UTCI (Confort Térmico):</span>
            <div className="text-xs font-bold text-emerald-200">
              {selectedProbe.readings.utci.toFixed(1)}°C — {selectedProbe.readings.utciCategory}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
