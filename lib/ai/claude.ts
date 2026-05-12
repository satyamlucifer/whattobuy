import Anthropic from '@anthropic-ai/sdk';
import { AIProvider, GenerateOptions } from './types';
import { parseLooseJSON } from '../parse';

const DEFAULT_MAX_OUTPUT_TOKENS = 8192;

export const claudeProvider: AIProvider = {
  name: 'claude',
  isConfigured: () => !!process.env.ANTHROPIC_API_KEY,
  async generate({ prompt, schema, maxOutputTokens }: GenerateOptions): Promise<any> {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const model = process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5';
    // Claude doesn't have a JSON-schema mode in the messages API. We embed the
    // schema in the system prompt and rely on parseLooseJSON for safety.
    const schemaHint = `Reply with valid JSON only — no prose, no code fences — matching this schema:\n${JSON.stringify(schema)}`;
    const message = await client.messages.create({
      model,
      max_tokens: maxOutputTokens ?? DEFAULT_MAX_OUTPUT_TOKENS,
      system: schemaHint,
      messages: [{ role: 'user', content: prompt }],
    });
    const text = message.content.find((b) => b.type === 'text');
    return parseLooseJSON(text && text.type === 'text' ? text.text : '');
  },
};
