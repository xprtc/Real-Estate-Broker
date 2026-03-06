import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Property {
  id: string;
  title: string;
  type: 'apartment' | 'house' | 'villa';
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  description: string;
  features: string[];
  imageUrl: string;
  hasTerrace: boolean;
}

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Loft in Bern City',
    type: 'apartment',
    location: 'Bern Center',
    price: 850000,
    bedrooms: 2,
    bathrooms: 1,
    area: 95,
    description: 'A stylish modern loft in the heart of Bern with high ceilings and industrial design.',
    features: ['Elevator', 'Central Heating', 'City View'],
    imageUrl: '/src/images/Loft Bern.jpg',
    hasTerrace: false,
  },
  {
    id: '2',
    title: 'Panoramic Penthouse with Terrace',
    type: 'apartment',
    location: 'Bern, Kirchenfeld',
    price: 1250000,
    bedrooms: 3,
    bathrooms: 2,
    area: 140,
    description: 'Stunning penthouse with a large 40m2 terrace overlooking the Alps.',
    features: ['Terrace', 'Luxury Kitchen', 'Parking'],
    imageUrl: '/src/images/Panoramic Kirchenfeld.jpg',
    hasTerrace: true,
  },
  {
    id: '3',
    title: 'Cozy Family Home in Köniz',
    type: 'house',
    location: 'Köniz, Bern',
    price: 1100000,
    bedrooms: 4,
    bathrooms: 2,
    area: 160,
    description: 'Perfect family home with a private garden and quiet neighborhood.',
    features: ['Garden', 'Garage', 'Fireplace'],
    imageUrl: '/src/images/Cozy Zprich.jpg',
    hasTerrace: true,
  },
  {
    id: '4',
    title: 'Luxury Villa in Muri',
    type: 'villa',
    location: 'Muri bei Bern',
    price: 2450000,
    bedrooms: 5,
    bathrooms: 3,
    area: 280,
    description: 'Exclusive villa with high-end finishes and a swimming pool.',
    features: ['Pool', 'Smart Home', 'Wine Cellar', 'Terrace'],
    imageUrl: '/src/images/Villa Muri.jpg',
    hasTerrace: true,
  },
  {
    id: '5',
    title: 'Compact Studio near University',
    type: 'apartment',
    location: 'Bern Länggasse',
    price: 450000,
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    description: 'Ideal for students or as an investment property.',
    features: ['Near Bus Stop', 'Modern Bath'],
    imageUrl: '/src/images/Kompakte Wohnung, Nähe Universität..jpg',
    hasTerrace: false,
  },
  {
    id: '6',
    title: 'Lake View Apartment',
    type: 'apartment',
    location: 'Thun (near Bern)',
    price: 980000,
    bedrooms: 3,
    bathrooms: 2,
    area: 110,
    description: 'Beautiful apartment with direct views of Lake Thun.',
    features: ['Lake View', 'Balcony', 'Modern'],
    imageUrl: '/src/images/Lake‑View‑Wohnung..jpg',
    hasTerrace: true,
  }
];

export async function queryProperties(userPrompt: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        role: "user",
        parts: [{ text: `You are a real estate assistant for "Real Estate Brokers". 
        Based on the user query, filter the properties and provide a helpful response.
        
        Properties: ${JSON.stringify(mockProperties)}
        
        User Query: "${userPrompt}"
        
        Instructions:
        1. Identify which property IDs match the user's request.
        2. If the user asks to "compare", highlight differences in bedrooms, price, or area.
        3. If the user asks for "terraces", only show those with hasTerrace: true.
        4. Return a JSON object with:
           - "message": A friendly response in German.
           - "matchedIds": Array of property IDs that match.
           - "comparison": (Optional) A string comparing the matched properties if requested.
        ` }]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          message: { type: Type.STRING },
          matchedIds: { type: Type.ARRAY, items: { type: Type.STRING } },
          comparison: { type: Type.STRING }
        },
        required: ["message", "matchedIds"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return { message: "Entschuldigung, ich konnte Ihre Anfrage nicht verarbeiten.", matchedIds: [] };
  }
}
