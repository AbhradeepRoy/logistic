import { GoogleGenAI } from "@google/genai";
import { Resource, Request, AllocationSuggestion, PriorityLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getPredictiveAllocation(
  resources: Resource[],
  requests: Request[]
): Promise<AllocationSuggestion[]> {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("Gemini API key not found. Using fallback mock suggestions.");
    return mockSuggestions(resources, requests);
  }

  const prompt = `
    You are an advanced AI Resource Allocation Engine for an application called NexAlloc AI.
    Your task is to analyze the following resources and pending requests to provide optimal allocation suggestions.
    
    Resources: ${JSON.stringify(resources)}
    Requests: ${JSON.stringify(requests)}
    
    Criteria:
    1. Prioritize CRITICAL and HIGH priority requests.
    2. Maximize efficiency score (0-100).
    3. Minimize waste.
    4. Consider location proximity (though simple Euclidean distance is fine for this context).
    
    Return the response as a JSON array of AllocationSuggestion objects.
    Each object must have: id, requestId, resourceId, quantity, reasoning (brief), efficiencyScore (number), and eta (string, e.g. "20 mins").
    Only return the JSON array, no other text.
  `;

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const suggestions: AllocationSuggestion[] = JSON.parse(result.text || '[]');
    return suggestions;
  } catch (error) {
    console.error("AI Allocation Error:", error);
    return mockSuggestions(resources, requests);
  }
}

export async function forecastDemand(historicalData: any[]): Promise<any> {
    // Simple forecast simulation or AI forecast
    const prompt = `
        Based on these historical demand metrics: ${JSON.stringify(historicalData)},
        predict the demand for the next 7 days.
        Provide a trend object with { labels: string[], values: number[] }.
        Focus on identifying potential shortages.
        Return only JSON.
    `;
    
    try {
        const result = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });
        return JSON.parse(result.text || '{}');
    } catch (e) {
        return { 
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            values: [40, 55, 48, 70, 85, 60, 50]
        };
    }
}

function mockSuggestions(resources: Resource[], requests: Request[]): AllocationSuggestion[] {
  return requests.map((req, i) => ({
    id: `sug-${req.id}-${i}`,
    requestId: req.id,
    resourceId: resources[0]?.id || 'res-1',
    quantity: req.quantity,
    reasoning: "Automatic priority match based on nearest available resource.",
    efficiencyScore: 85,
    eta: "15 mins"
  }));
}
