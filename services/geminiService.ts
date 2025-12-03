import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeProfileConfig = async (url: string, contentSnippet: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please check your environment variables.";
  }

  try {
    const prompt = `
      You are an expert network engineer familiar with Clash, V2Ray, Trojan, and Shadowsocks protocols.
      
      I have a subscription URL: "${url}"
      And here is a snippet of the configuration content (decoded or raw):
      "${contentSnippet}"
      
      Please analyze this subscription. 
      1. Identify the protocols used (VMess, SS, Trojan, etc.).
      2. Estimate the region quality or server types based on the snippet names.
      3. Give a brief summary of whether this looks like a valid high-quality configuration.
      4. Keep the response concise, formatted in Markdown, suitable for a dashboard tooltip.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Failed to analyze configuration due to network or API error.";
  }
};

export const generateMockConfig = async (keywords: string): Promise<string> => {
  if (!apiKey) return "API Key missing";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a valid YAML snippet for a Clash Proxy Provider based on these keywords: "${keywords}". 
      Include 3-4 distinct nodes (e.g., HK, JP, US). return ONLY the yaml code block.`,
    });
    return response.text || "";
  } catch (e) {
    return "# Error generating config";
  }
}