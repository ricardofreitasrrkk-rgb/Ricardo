
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDiagnosticHelp = async (symptoms: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise os seguintes sintomas de um veículo e sugira possíveis problemas de diagnóstico, codificação ou mecânica: ${symptoms}`,
      config: {
        systemInstruction: "Você é um mestre mecânico e especialista em diagnóstico eletrônico automotivo com 20 anos de experiência.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao obter diagnóstico:", error);
    return "Desculpe, não foi possível realizar o diagnóstico automático agora. Por favor, traga o veículo à oficina.";
  }
};

export const generatePromoBanner = async (campaignTitle: string) => {
    // This is a placeholder for potential image generation if requested.
    // In this app, we will use Gemini for content generation.
    return `Poster 3D Profissional para: ${campaignTitle}`;
};
