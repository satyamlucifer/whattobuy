import { SchemaType, ResponseSchema, Schema } from '@google/generative-ai';

// Builds the response schema for a product recommendation list.
// specFields: the per-product spec shape, e.g. for phones { display, chip, camera, battery }.
export function buildRecommendationsSchema(specFields: Record<string, string>): ResponseSchema {
  const specProps: Record<string, Schema> = {};
  for (const [field, description] of Object.entries(specFields)) {
    specProps[field] = { type: SchemaType.STRING, description };
  }

  const itemSchema: Schema = {
    type: SchemaType.OBJECT,
    properties: {
      id:          { type: SchemaType.STRING },
      name:        { type: SchemaType.STRING, description: 'Exact product name' },
      brand:       { type: SchemaType.STRING, description: 'Brand in UPPERCASE' },
      price_usd:   { type: SchemaType.NUMBER },
      price_local: { type: SchemaType.NUMBER },
      currency:    { type: SchemaType.STRING },
      match:       { type: SchemaType.INTEGER, description: 'Match % 60–99' },
      image_url:   { type: SchemaType.STRING, description: 'Short manufacturer URL or empty string' },
      amazon_url:  { type: SchemaType.STRING },
      brand_url:   { type: SchemaType.STRING },
      specs: {
        type: SchemaType.OBJECT,
        properties: specProps,
        required: Object.keys(specProps),
      },
      strengths:   { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      tradeoffs:   { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      reasoning:   { type: SchemaType.STRING, description: '3–4 sentence paragraph' },
    },
    required: [
      'id', 'name', 'brand', 'price_usd', 'price_local', 'currency',
      'match', 'amazon_url', 'specs', 'strengths', 'tradeoffs', 'reasoning',
    ],
  };

  return {
    type: SchemaType.ARRAY,
    items: itemSchema,
  };
}
