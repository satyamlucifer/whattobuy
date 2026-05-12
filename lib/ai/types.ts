import { ResponseSchema } from '@google/generative-ai';

export type ProviderName = 'gemini' | 'openai' | 'claude';

export interface GenerateOptions {
  prompt: string;
  schema: ResponseSchema;          // JSON schema for the response (array of items)
  maxOutputTokens?: number;        // upper bound, defaults to a safe ceiling
}

export interface AIProvider {
  name: ProviderName;
  isConfigured(): boolean;
  generate(opts: GenerateOptions): Promise<any>;  // returns parsed JSON (array or object)
}
