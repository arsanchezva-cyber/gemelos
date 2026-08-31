import { PresentationSlide } from '../types';

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 1,
    badge: "Visión & Transformación Urbana",
    title: "Gemelo Digital a Microescala & Naturaleza Urbana",
    subtitle: "Modelado dinámico de contaminantes, microclima térmico y diseño de Soluciones Basadas en la Naturaleza (SbN)",
    contentTitle: "El Paradigma del Gemelo Digital Ambiental a Escala Peatonal (1:1)",
    keyTakeaway: "La confluencia de fluidodinámica computacional (CFD), sensórica IoT de alta resolución y bioingeniería urbana permite transformar cañones urbanos hostiles en oasis bioclimáticos resilientes.",
    bullets: [
      {
        title: "Hiper-resolución Espacio-Temporal (<1m³)",
        desc: "Superación de las estaciones meteorológicas regionales mediante simulación de microfísica de fluidos en la capa del dosel urbano (Urban Canopy Layer).",
        highlight: "Resolución submétrica",
        iconName: "Maximize2"
      },
      {
        title: "Doble Amenaza Sinergética: Calor + Polución",
        desc: "Las olas de calor intensifican la química atmosférica de precursores de O3 y NO2, mientras que el atrapamiento de partículas PM2.5 amplifica el estrés cardiovascular en peatones.",
        highlight: "Efecto compuesto",
        iconName: "Flame"
      },
      {
        title: "Diseño Basado en Evidencia (SbN de Precisión)",
        desc: "Ubicación aerodinámicamente óptima de canopias arbóreas, barreras vegetales y techos vivos para evitar el bloqueo del flujo de ventilación y maximizar la deposición seca.",
        highlight: "Biofísica aplicada",
        iconName: "Trees"
      }
    ],
    metrics: [
      { label: "Población Urbana Expuesta", value: "92%", sublabel: "a niveles OMS de PM2.5 superiores a la guía", trend: "up", color: "text-amber-400" },
      { label: "Efecto Isla de Calor (UHI)", value: "+4.5°C a +8.5°C", sublabel: "sobre áreas perimetrales no urbanizadas", trend: "up", color: "text-rose-400" },
      { label: "Potencial Enfriamiento SbN", value: "-3.5°C a -6.0°C", sublabel: "mediante sombra + evapotranspiración", trend: "down", color: "text-emerald-400" }
    ],
    diagramType: "concept_flow",
    speakerNotes: "Bienvenidos a la presentación ejecutiva. Tradicionalmente las ciudades han gestionado la calidad del aire con estaciones de fondo a macroescala. Sin embargo, el 80% de la exposición ciudadana ocurre a escala de microcañón urbano (1.5 m del suelo). Hoy demostraremos cómo el gemelo digital predice estos vórtices y optimiza la infraestructura verde urbana."
  },
  {
    id: 2,
    badge: "Física del Cañón Urbano",
    title: "El Desafío del 'Street Canyon' & la Isla de Calor",
    subtitle: "Aerodinámica de vórtices atrapados, radiación de onda corta y acumulación de emisiones a ras de suelo",
    contentTitle: "Mecanismos de Atrapamiento de Contaminantes y Sobrecalentamiento",
    keyTakeaway: "La relación geométrica Aspect Ratio (H/W > 1.5) induce un vórtice de recirculación cerrado que aísla el fondo de la calle del viento libre superior, concentrando gases de escape en la acera de sotavento.",
    bullets: [
      {
        title: "Vórtice de Cavidad de Recirculación (Skimming Flow)",
        desc: "El viento perpendicular a la calle genera una rotación interna donde el aire contaminado desciende hacia la acera opuesta sin disiparse hacia la atmósfera libre.",
        highlight: "Flujo rasante",
        iconName: "Wind"
      },
      {
        title: "Atrapamiento Radiativo & Trampa de Calor",
        desc: "Superficies asfálticas con albedo bajo (<0.15) absorben radiación solar y la reemiten como calor de onda larga hacia las paredes del cañón, impidiendo el enfriamiento nocturno.",
        highlight: "Balance radiativo",
        iconName: "Sun"
      },
      {
        title: "Incompatibilidad de Canopia Mal Diseñada",
        desc: "Árboles excesivamente densos en cañones estrechos pueden actuar como un 'techo' que sella los gases vehiculares a nivel del suelo si no se diseñan con porosidad aerodinámica.",
        highlight: "Diseño poroso",
        iconName: "ShieldAlert"
      }
    ],
    metrics: [
      { label: "Concentración en Sotavento", value: "+300%", sublabel: "vs acera de barlovento en cañones profundos", trend: "up", color: "text-rose-400" },
      { label: "Temperatura Superficial Asfalto", value: ">58°C", sublabel: "con radiación cenital de 950 W/m²", trend: "up", color: "text-orange-400" },
      { label: "Estrés Térmico Peatonal UTCI", value: ">41°C", sublabel: "clasificado como 'Estrés Fuerte a Extremo'", trend: "up", color: "text-red-400" }
    ],
    diagramType: "street_canyon_cfd",
    speakerNotes: "Observemos el diagrama de fluidodinámica del cañón urbano. Al soplar el viento sobre los edificios, se produce un desprendimiento de capa límite y un vórtice rotatorio interno. El 90% de los peatones inhala concentraciones que superan hasta 4 veces los valores medios de la ciudad. El calor acumulado eleva la temperatura radiante media hasta umbrales peligrosos."
  },
  {
    id: 3,
    badge: "Arquitectura Tecnológica",
    title: "Arquitectura del Gemelo Digital a Microescala",
    subtitle: "Integración de modelos numéricos CFD RANS/LES, mallas 3D LiDAR y telemetría de microsensores",
    contentTitle: "Pipeline de Simulación, Asimilación de Datos y Telemetría en Tiempo Real",
    keyTakeaway: "Un ecosistema continuo que acopla datos meteorológicos sinópticos, conteo vehicular y sensórica IoT con modelos de dispersión microclimática para predecir escenarios en segundos.",
    bullets: [
      {
        title: "Motor CFD Hidrodinámico Microclimático",
        desc: "Resolución de ecuaciones de Navier-Stokes con cierre de turbulencia k-ε y balance acoplado de radiación de onda corta/larga y evapotranspiración de la biomasa.",
        highlight: "CFD acoplado",
        iconName: "Cpu"
      },
      {
        title: "Red de Microsensores IoT Calibrados por IA",
        desc: "Asimilación de datos de partículas láser ópticas (OPC) y celdas electroquímicas corregidas por humedad relativa y deriva térmica en tiempo real.",
        highlight: "Edge Telemetry",
        iconName: "Radio"
      },
      {
        title: "Módulo de Intervención SbN Paramétrica",
        desc: "Simulador interactivo donde urbanistas colocan especies con Índice de Área Foliar (LAI) real, barreras vegetales y pavimentos fríos con respuesta visual inmediata.",
        highlight: "What-If Sandbox",
        iconName: "Sliders"
      }
    ],
    metrics: [
      { label: "Malla de Celdas Volumétricas", value: "0.5m x 0.5m", sublabel: "para resolución a altura de respiración humana", trend: "neutral", color: "text-cyan-400" },
      { label: "Latencia de Cálculo Predictivo", value: "<1.2 seg", sublabel: "mediante aproximación neuronal acelerada", trend: "down", color: "text-emerald-400" },
      { label: "Precisión de Calibración R²", value: "0.91", sublabel: "validado contra campañas experimentales in-situ", trend: "up", color: "text-indigo-400" }
    ],
    diagramType: "digital_twin_arch",
    speakerNotes: "El gemelo digital se estructura en cuatro capas: 1) Modelado 3D de envolventes urbanas con LiDAR, 2) Asimilación de telemetría IoT y aforos de tráfico, 3) Motor CFD de resolución rápida de Navier-Stokes y transporte de calor/contaminantes, y 4) Interfaz de toma de decisiones para intervención de infraestructura verde."
  },
  {
    id: 4,
    badge: "Estrategias de Mitigación",
    title: "Portafolio de Soluciones Basadas en la Naturaleza (SbN)",
    subtitle: "Mecanismos biofísicos de deposición seca, filtración aerodinámica, sombra y micro-refrigeración",
    contentTitle: "Especies y Soluciones Estratégicas para la Resiliencia Microclimática",
    keyTakeaway: "Las SbN no son mero ornato paisajístico: son bio-filtros de alto rendimiento cuya efectividad depende de la morfología foliar, rugosidad superficial y arquitectura de estratos.",
    bullets: [
      {
        title: "Canopia Arbórea Estratificada de Copa Abierta",
        desc: "Especies caducifolias con alta rugosidad foliar (Platanus x hispanica, Quercus robur, Celtis australis) que interceptan PM sin sellar el escape convectivo.",
        highlight: "Sombra + Deposición",
        iconName: "TreePine"
      },
      {
        title: "Setos y Pantallas Vegetales Bajas (Hedges)",
        desc: "Ubicados entre calzada y acera (1.5-2.0m de altura) actúan como barrera aerodinámica que desvía los chorros de escape hacia arriba y captura partículas pesadas.",
        highlight: "Escudo Peatonal",
        iconName: "Shield"
      },
      {
        title: "Muros y Techos Verdes Evapotranspirativos",
        desc: "Enfriamiento de la envolvente del edificio por calor latente de evaporación, reduciendo la temperatura superficial de 50°C a 28°C y reduciendo la demanda de A/C.",
        highlight: "Envolvente Bioclimática",
        iconName: "Layers"
      },
      {
        title: "Microbosques Densos Miyawaki & Bioswales",
        desc: "Plantaciones de alta densidad en nodos viales y plazas que crean microclimas aislados de alta biodiversidad y retención de escorrentía pluvial.",
        highlight: "Bolsas de Frescor",
        iconName: "Droplets"
      }
    ],
    metrics: [
      { label: "Tasa de Evapotranspiración", value: "300-450 L/día", sublabel: "por árbol maduro en día soleado", trend: "up", color: "text-emerald-400" },
      { label: "Captura de Partículas PM", value: "1.2 - 2.8 g/m²", sublabel: "de área foliar en periodo estival", trend: "up", color: "text-teal-400" },
      { label: "Descenso Temperatura Techos", value: "-18°C a -25°C", sublabel: "en comparación con techos asfálticos oscuros", trend: "down", color: "text-blue-400" }
    ],
    diagramType: "sbn_portfolio",
    speakerNotes: "Aquí desglosamos las cuatro familias clave de SbN. Es crítico destacar el papel de los setos bajos en calzadas: mientras que los árboles dan sombra pero permiten paso de aire, los setos actúan como el escudo primario frente a las emisiones de tubos de escape antes de que alcancen a los niños en cochecitos o peatones."
  },
  {
    id: 5,
    badge: "Resultados & Validación",
    title: "Impacto Cuantitativo: Escenario Base vs Intervención",
    subtitle: "Evaluación comparativa a nivel de microescala en un cañón urbano de tráfico medio-alto (1800 veh/h)",
    contentTitle: "Métricas de Desempeño Ambiental y Reducción de Exposición Crítica",
    keyTakeaway: "La intervención combinada (árboles porosos + setos separadores + pavimento reflectivo) logra mitigar simultáneamente el calor extremo y la concentración de tóxicos respirables.",
    bullets: [
      {
        title: "Reducción de PM2.5 a Nivel Peatonal: -38.4%",
        desc: "Descenso de la concentración en acera de sotavento de 48.5 µg/m³ (Alerta de Salud) a 29.8 µg/m³, alejando a la población vulnerable del rango de toxicidad aguda.",
        highlight: "Salud pública",
        iconName: "Activity"
      },
      {
        title: "Disminución de Temperatura de Aire y Superficie: -4.3°C / -14.6°C",
        desc: "El sombreamiento de copa reduce la radiación solar directa sobre pavimentos, disminuyendo la carga de calor radiante sobre el cuerpo humano.",
        highlight: "Alivio térmico",
        iconName: "Thermometer"
      },
      {
        title: "Mejora del Confort Térmico Universal (UTCI): 2 Categorías",
        desc: "Paso de 'Estrés Térmico Muy Fuerte' (UTCI 41.2°C) a 'Estrés Térmico Moderado' (UTCI 32.5°C), permitiendo caminabilidad segura durante horas diurnas.",
        highlight: "Habitabilidad",
        iconName: "Smile"
      }
    ],
    metrics: [
      { label: "Reducción PM2.5 Peatonal", value: "-38.4%", sublabel: "en respiración a 1.5m", trend: "down", color: "text-emerald-400" },
      { label: "Reducción Pico Térmico Superficial", value: "-14.6°C", sublabel: "de 54.2°C a 39.6°C en calzada y acera", trend: "down", color: "text-blue-400" },
      { label: "Reducción Absorción NO2", value: "-29.2%", sublabel: "fijación y dispersión aerodinámica", trend: "down", color: "text-teal-400" }
    ],
    diagramType: "metrics_matrix",
    speakerNotes: "Los resultados modelados demuestran que las intervenciones híbridas no compiten con la movilidad, sino que optimizan el espacio público. Logramos un descenso de casi 40% en PM2.5 y una reducción de 4.3°C en temperatura de bulbo seco, lo que salva vidas durante olas de calor combinadas con episodios de contaminación."
  },
  {
    id: 6,
    badge: "Gobernanza & Hoja de Ruta",
    title: "Hoja de Ruta de Implementación & Planificación Urbana",
    subtitle: "Del prototipo del gemelo digital a la ordenanza municipal y el plan de resiliencia climática urbana",
    contentTitle: "Fases de Escalamiento Metropolitano y Criterios de Decisión",
    keyTakeaway: "El gemelo digital permite justificar inversiones públicas con retorno cuantificado en salud pública, ahorro energético en climatización y resiliencia ante el cambio climático.",
    bullets: [
      {
        title: "Fase 1: Mapeo de Micro-Vulnerabilidad Urbana",
        desc: "Identificación de 'puntos calientes' (escuelas, residencias geriátricas, corredores comerciales densos) con relaciones H/W críticas y alta densidad vehicular.",
        highlight: "Diagnóstico",
        iconName: "MapPin"
      },
      {
        title: "Fase 2: Simulación y Co-diseño de Corredores Verdes",
        desc: "Uso del simulador gemelo digital para evaluar diferentes combinaciones de especies vegetales, costos de mantenimiento y compatibilidad con servicios subterráneos.",
        highlight: "Modelado Previo",
        iconName: "CheckCircle2"
      },
      {
        title: "Fase 3: Despliegue Físico y Monitoreo IoT en Bucle Cerrado",
        desc: "Instalación de la infraestructura verde con microsensores IoT integrados para verificar el rendimiento ecológico en tiempo real y guiar el riego inteligente.",
        highlight: "Bucle Cerrado",
        iconName: "RefreshCw"
      }
    ],
    metrics: [
      { label: "Retorno en Ahorro Sanitario", value: "$4.20", sublabel: "ahorrados en salud por cada $1 invertido en SbN", trend: "up", color: "text-emerald-400" },
      { label: "Ahorro Energético Edificatorio", value: "-22%", sublabel: "en demanda eléctrica para aire acondicionado", trend: "down", color: "text-cyan-400" },
      { label: "Horizonte de Despliegue", value: "3-5 Años", sublabel: "para transformación de ejes metropolitanos", trend: "neutral", color: "text-indigo-400" }
    ],
    diagramType: "policy_roadmap",
    speakerNotes: "Para concluir, la hoja de ruta propone pasar del diagnóstico a la acción vinculante. Utilizar el gemelo digital como herramienta regulatoria permite que cada nueva obra o renovación urbana demuestre computacionalmente que reduce el estrés térmico y la exposición a contaminantes antes de otorgar licencias."
  }
];
