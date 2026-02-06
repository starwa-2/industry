
import { GoogleGenAI, Type } from "@google/genai";
import { JobTokens } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TOKEN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    jobNumber: { type: Type.STRING, description: 'The job card number, usually prefixed with JB' },
    batchNumber: { type: Type.STRING, description: 'The batch identifier' },
    processName: { type: Type.STRING, description: 'The name of the industrial process (e.g., Hardening, Annealing)' },
    furnaceNumber: { type: Type.STRING, description: 'The furnace identifier or number' },
    operatorCode: { type: Type.STRING, description: 'Short alphanumeric code for the operator' },
    date: { type: Type.STRING, description: 'Date in YYYYMMDD format' },
    time: { type: Type.STRING, description: 'Time in HHMM format' },
    sequenceNumber: { type: Type.STRING, description: 'Unique sequence increment' },
    imageStage: { type: Type.STRING, description: 'The current stage of imaging (e.g., FINAL, INSP, START)' },
  },
  required: ['jobNumber', 'batchNumber', 'processName', 'furnaceNumber', 'operatorCode', 'date', 'time', 'sequenceNumber', 'imageStage'],
};

export async function extractTokensFromImage(base64Image: string, mimeType: string): Promise<JobTokens> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1] || base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: "Extract industrial job card metadata from this image. If values are not clearly visible, provide your best guess based on industrial naming conventions. Return strictly valid JSON."
          }
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: TOKEN_SCHEMA,
      },
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as JobTokens;
  } catch (error) {
    console.error("OCR Extraction failed:", error);
    // Return empty tokens on failure for manual entry
    return {
      jobNumber: "",
      batchNumber: "",
      processName: "",
      furnaceNumber: "",
      operatorCode: "",
      date: new Date().toISOString().split('T')[0].replace(/-/g, ''),
      time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }).replace(':', ''),
      sequenceNumber: "001",
      imageStage: "RAW",
    };
  }
}
