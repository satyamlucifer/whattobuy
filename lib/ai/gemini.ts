import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIProvider, GenerateOptions } from './types';
import { parseLooseJSON } from '../parse';

const DEFAULT_MAX_OUTPUT_TOKENS = 8192;

export const geminiProvider: AIProvider = {
  name: 'gemini',
  isConfigured: () => !!process.env.GEMINI_API_KEY,
  async generate({ prompt, schema, maxOutputTokens }: GenerateOptions): Promise<any> {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({
      model: process.env.GEMINI_MODEL || 'gemini-3-flash-preview',
      generationConfig: {
        maxOutputTokens: maxOutputTokens ?? DEFAULT_MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    // With responseSchema, output is constrained JSON. parseLooseJSON is a
    // safety net for the rare malformed case.
    return parseLooseJSON(text);
  },
};
