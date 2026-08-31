import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Lazy initializer for Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Endpoint: AI Urban Microclimate & Nature-Based Solutions Analysis
app.post("/api/gemini/analyze-scenario", async (req, res) => {
  try {
    const { scenarioData, userPrompt, focusArea } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback with rich default scientific evaluation if API key is not yet set
      return res.json({
        success: true,
        isFallback: true,
        analysis: {
          summary: "Diagnóstico a Microescala: Efecto Cañón Urbano (Street Canyon) con Atrapamiento de PM2.5 y Sobrecarga Térmica.",
          canyonVortexDiagnostic: "La relación geométrica H/W (altura/anchura) combinada con el flujo vehicular genera un vórtice cerrado de recirculación que acumula contaminantes en la acera de sotavento a 1.5m (altura de inhalación peatonal).",
          thermalImpact: "La baja reflectividad (albedo ~0.15) de asfaltos y fachadas oscuras eleva la Temperatura Radiante Media (MRT) a >54°C, provocando estrés térmico severo (UTCI >38°C).",
          recommendedInterventions: [
            {
              title: "Estratificación de Canopia Arbórea Porosa",
              description: "Introducción de especies de copa abierta y alta retención foliar (Platanus x hispanica / Jacaranda mimosifolia) para permitir la ventilación del cañón sin bloquear la dispersión vertical.",
              expectedImpact: "Reducción de PM2.5 peatonal en un 32% y caída térmica superficial de -4.8°C por sombreamiento y evapotranspiración.",
              priority: "Alta"
            },
            {
              title: "Pantallas Vegetales Densas a Nivel de Suelo (Hedges)",
              description: "Setos perennes de 1.5m a 2m (Ligustrum vulgare / Viburnum tinus) entre la calzada y las aceras peatonales como barrera física de captura de partículas pesadas y freno a turbulencias de escape.",
              expectedImpact: "Disminución del 40% en exposición directa de peatones y ciclistas a material particulado.",
              priority: "Alta"
            },
            {
              title: "Techos y Muros Verdes Evapotranspirativos",
              description: "Revestimiento de fachadas expuestas al sol de la tarde con sistemas modulares de bajo consumo hídrico (Sedum spp. + trepadoras caducifolias).",
              expectedImpact: "Descenso de la temperatura superficial de envolvente en hasta -12°C y mejora del microclima en azoteas.",
              priority: "Media"
            },
            {
              title: "Pavimentos Fríos Permeables y Bioswales",
              description: "Sustitución de áreas de estacionamiento y aceras por adoquines porosos reflectivos (Albedo >0.45) con zanjas de bioinfiltración vegetal.",
              expectedImpact: "Atenuación del calor radiante nocturno y recarga freática ante lluvias torrenciales.",
              priority: "Media"
            }
          ],
          quantitativeProjection: {
            deltaTempC: -4.2,
            deltaPM25Percent: -36.5,
            deltaNO2Percent: -28.0,
            utciComfortImprovement: "Transición de 'Estrés Térmico Muy Fuerte' a 'Confort Moderado'",
            runoffReductionPercent: -45.0
          },
          monitoringKeypoints: [
            "Ubicar sensores IoT a 1.2m-1.8m en acera de sotavento para medir el pico de exposición pediátrica y peatonal.",
            "Registrar temperatura superficial termográfica antes y después del despliegue de canopia en meses cálidos.",
            "Monitorear la salud y estrés hídrico de la vegetación para garantizar la tasa máxima de evapotranspiración."
          ]
        }
      });
    }

    const ai = getGenAI();

    const systemPrompt = `Eres un científico e ingeniero experto en Modelado de Calidad del Aire a Microescala (CFD/ENVI-met), Meteorología Urbana, Isla de Calor Urbana (UHI) y Soluciones Basadas en la Naturaleza (SbN / Nature-based Solutions).
Tu tarea es analizar los datos del gemelo digital de microescala urbana y proporcionar un diagnóstico técnico riguroso, cuantitativo y accionable en ESPAÑOL.
Devuelve SIEMPRE un JSON válido estructurado con las siguientes claves:
{
  "summary": string (resumen ejecutivo del diagnóstico a microescala),
  "canyonVortexDiagnostic": string (explicación de la dinámica de fluidos, recirculación de vórtice de cañón y atrapamiento de PM2.5/NO2),
  "thermalImpact": string (análisis de la radiación solar, albedo, acumulación de calor sensible y estrés térmico UTCI),
  "recommendedInterventions": [
    {
      "title": string,
      "description": string,
      "expectedImpact": string,
      "priority": "Alta" | "Media" | "Baja"
    }
  ],
  "quantitativeProjection": {
    "deltaTempC": number (ejemplo -3.8),
    "deltaPM25Percent": number (ejemplo -35),
    "deltaNO2Percent": number (ejemplo -27),
    "utciComfortImprovement": string,
    "runoffReductionPercent": number (ejemplo -40)
  },
  "monitoringKeypoints": [string, string, string]
}`;

    const promptContent = `Datos del Gemelo Digital Urbano a Microescala:
${JSON.stringify(scenarioData, null, 2)}

Enfoque o consulta del usuario:
${userPrompt || "Optimizar la mitigación simultánea de calor extremo y exposición a contaminantes vehiculares mediante Soluciones Basadas en la Naturaleza (SbN)."}
Área de atención: ${focusArea || "Cañón urbano comercial y residencial mixto"}

Proporciona el diagnóstico en formato JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: promptContent,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(rawText);
    } catch {
      parsedData = { rawResponse: rawText };
    }

    res.json({
      success: true,
      analysis: parsedData,
    });
  } catch (error: any) {
    console.error("Gemini Scenario Analysis Error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Error al procesar el análisis con Gemini.",
    });
  }
});

// Endpoint: AI Botanical & Technical Species Guide
app.post("/api/gemini/species-advisor", async (req, res) => {
  try {
    const { climateZone, streetGeometry, primaryGoal } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        success: true,
        isFallback: true,
        recommendations: [
          {
            commonName: "Plátano de Sombra",
            scientificName: "Platanus x hispanica",
            pmCaptureScore: 9.4,
            coolingCapacity: "Muy Alta (Evapotranspiración ~350 L/día en madurez)",
            lai: 4.8,
            canopyType: "Copa amplia con alta rugosidad foliar y tricomas",
            bvocEmission: "Baja a Media (bajo riesgo de formación de ozono troposférico)",
            recommendedLocation: "Avenidas anchas y bulevares con espacio radicular >8m²"
          },
          {
            commonName: "Almez / Lledoner",
            scientificName: "Celtis australis",
            pmCaptureScore: 8.8,
            coolingCapacity: "Alta (alta resiliencia a sequía y olas de calor >40°C)",
            lai: 4.2,
            canopyType: "Follaje denso pero poroso, hojas ásperas ideales para fijar PM10 y PM2.5",
            bvocEmission: "Muy Baja",
            recommendedLocation: "Aceras intermedias y alcorques corridos"
          },
          {
            commonName: "Aligustre / Seto barrera",
            scientificName: "Ligustrum japonicum / vulgare",
            pmCaptureScore: 9.1,
            coolingCapacity: "Media (Excelente micro-sombra a nivel de acera)",
            lai: 5.5,
            canopyType: "Seto denso bajo de 1.5m a 2m, interceptor de emisiones a altura de tubos de escape",
            bvocEmission: "Baja",
            recommendedLocation: "Separador entre carril vehicular y senda peatonal / ciclovía"
          }
        ]
      });
    }

    const ai = getGenAI();
    const systemPrompt = `Eres un ecólogo urbano y botánico experto en silvicultura urbana, captura de material particulado (PM2.5/PM10), absorción de NOx/SOx y enfriamiento bioclimático.
Genera una lista de especies vegetales recomendadas en JSON estructurado:
{
  "recommendations": [
    {
      "commonName": string,
      "scientificName": string,
      "pmCaptureScore": number (1 a 10),
      "coolingCapacity": string,
      "lai": number (Índice de Área Foliar),
      "canopyType": string,
      "bvocEmission": string (emisiones de compuestos orgánicos volátiles biogénicos),
      "recommendedLocation": string
    }
  ],
  "urbanForestryTips": [string, string]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Zona climática: ${climateZone || "Mediterráneo / Templado cálido"}, Geometría urbana: ${streetGeometry || "Cañón urbano medio H/W ~1.2"}, Objetivo principal: ${primaryGoal || "Mitigación combinada de PM2.5 y calor extremo"}.`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, ...parsed });
  } catch (error: any) {
    console.error("Species Advisor Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Digital Twin Server running on http://localhost:${PORT}`);
  });
}

startServer();
