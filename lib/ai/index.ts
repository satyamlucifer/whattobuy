import { AIProvider, ProviderName } from './types';
import { geminiProvider } from './gemini';
import { openaiProvider } from './openai';
import { claudeProvider } from './claude';

const providers: Record<ProviderName, AIProvider> = {
  gemini: geminiProvider,
  openai: openaiProvider,
  claude: claudeProvider,
};

const FALLBACK_ORDER: ProviderName[] = ['gemini', 'openai', 'claude'];

export function getProvider(requested?: ProviderName): AIProvider {
  const envDefault = (process.env.AI_PROVIDER as ProviderName) || 'gemini';
  const chosen = requested || envDefault;
  const provider = providers[chosen];

  if (!provider) {
    throw new Error(`Unknown AI provider "${chosen}". Available: ${Object.keys(providers).join(', ')}`);
  }
  if (provider.isConfigured()) return provider;

  for (const candidate of FALLBACK_ORDER) {
    if (providers[candidate].isConfigured()) {
      console.warn(`Provider "${chosen}" not configured, falling back to "${candidate}"`);
      return providers[candidate];
    }
  }
  throw new Error('No AI provider is configured. Set GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY.');
}

export function listConfiguredProviders(): ProviderName[] {
  return (Object.keys(providers) as ProviderName[]).filter(n => providers[n].isConfigured());
}

// Returns all configured providers in priority order — used for retry chain
export function getProviderChain(requested?: ProviderName): AIProvider[] {
  const envDefault = (process.env.AI_PROVIDER as ProviderName) || 'gemini';
  const first = requested || envDefault;
  const order = [first, ...FALLBACK_ORDER.filter(p => p !== first)];
  return order.map(p => providers[p]).filter(p => p?.isConfigured());
}

export type { ProviderName, AIProvider } from './types';
