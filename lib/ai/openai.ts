import OpenAI from 'openai';
import { AIProvider, GenerateOptions } from './types';
import { parseLooseJSON } from '../parse';

const DEFAULT_MAX_OUTPUT_TOKENS = 8192;

// OpenAI's response_format json_schema expects the schema at the top level
// to be an object. Since our schemas describe an array, wrap it.
function wrapArraySchema(schema: any): any {
  if (schema?.type === 'array') {
    return {
      type: 'object',
      properties: { items: schema },
      required: ['items'],
      additionalProperties: false,
    };
  }
  return schema;
}

export const openaiProvider: AIProvider = {
  name: 'openai',
  isConfigured: () => !!process.env.OPENAI_API_KEY,
  async generate({ prompt, schema, maxOutputTokens }: GenerateOptions): Promise<any> {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

    const wasArray = schema?.type === 'array';
    const wrapped = wrapArraySchema(schema);

    const completion = await client.chat.completions.create({
      model,
      max_tokens: maxOutputTokens ?? DEFAULT_MAX_OUTPUT_TOKENS,
      messages: [
        { role: 'system', content: 'Reply with valid JSON matching the provided schema.' },
        { role: 'user', content: prompt },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'recommendations',
          strict: false,
          schema: wrapped,
        },
      } as any,
    });
    const text = completion.choices[0]?.message?.content || '';
    const parsed = parseLooseJSON(text);
    return wasArray ? (parsed.items ?? parsed) : parsed;
  },
};
