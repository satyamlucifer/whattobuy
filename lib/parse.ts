// Generic helpers for parsing AI JSON responses. The provider layer enforces
// JSON output structurally (responseSchema / response_format), but these
// helpers remain as a safety net for providers that don't, or for the
// occasional non-conforming response.

function repairLiteralNewlinesInStrings(text: string): string {
  let out = '';
  let inString = false;
  let escape = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (escape) { out += c; escape = false; continue; }
    if (c === '\\' && inString) { out += c; escape = true; continue; }
    if (c === '"') { inString = !inString; out += c; continue; }
    if (inString && c === '\n') { out += '\\n'; continue; }
    if (inString && c === '\r') { out += '\\r'; continue; }
    out += c;
  }
  return out;
}

function extractOutermost(text: string, openChar: '[' | '{'): string | null {
  const closeChar = openChar === '[' ? ']' : '}';
  const start = text.indexOf(openChar);
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (escape) { escape = false; continue; }
    if (inString) {
      if (c === '\\') escape = true;
      else if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') {
      depth--;
      if (depth === 0) return c === closeChar ? text.slice(start, i + 1) : null;
    }
  }
  return null;
}

// Repair the common LLM JSON mistakes:
//   - code fences (``` and ```json)
//   - literal newlines/CR inside string values
//   - trailing commas before } or ]
//   - prose appended after the JSON
export function parseLooseJSON<T = any>(rawText: string): T {
  let content = rawText.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  content = repairLiteralNewlinesInStrings(content);

  // Prefer array, fall back to object — whichever appears first.
  const idxArr = content.indexOf('[');
  const idxObj = content.indexOf('{');
  let extracted: string | null = null;
  if (idxArr !== -1 && (idxObj === -1 || idxArr < idxObj)) extracted = extractOutermost(content, '[');
  else if (idxObj !== -1) extracted = extractOutermost(content, '{');
  if (extracted) content = extracted;

  content = content.replace(/,(\s*[}\]])/g, '$1');

  try {
    return JSON.parse(content) as T;
  } catch (e: any) {
    const err = new Error(`Could not parse AI response as JSON: ${e.message}`);
    (err as any).rawText = rawText;
    (err as any).cleaned = content;
    throw err;
  }
}
