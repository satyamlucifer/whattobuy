import { join } from 'path';

const TTL_SECONDS = 60 * 60 * 24; // 24h

interface CacheEntry {
  value: any;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry>();

// File cache dir: /tmp in production (serverless), .cache/ locally
const FILE_CACHE_DIR =
  process.env.CACHE_DIR ||
  (process.env.NODE_ENV === 'production' ? '/tmp/wtb-cache' : join(process.cwd(), '.cache'));

function safeFileName(key: string): string {
  return key.replace(/[^a-z0-9_-]/gi, '_').slice(0, 180) + '.json';
}

async function fileCacheGet<T>(key: string): Promise<T | null> {
  try {
    const { readFile, unlink } = await import('fs/promises');
    const filePath = join(FILE_CACHE_DIR, safeFileName(key));
    const raw = await readFile(filePath, 'utf-8');
    const entry: CacheEntry = JSON.parse(raw);
    if (Date.now() > entry.expiresAt) {
      unlink(filePath).catch(() => {});
      return null;
    }
    return entry.value as T;
  } catch {
    return null;
  }
}

async function fileCacheSet(key: string, value: any, ttlSeconds: number): Promise<void> {
  try {
    const { writeFile, mkdir } = await import('fs/promises');
    await mkdir(FILE_CACHE_DIR, { recursive: true });
    const filePath = join(FILE_CACHE_DIR, safeFileName(key));
    const entry: CacheEntry = { value, expiresAt: Date.now() + ttlSeconds * 1000 };
    await writeFile(filePath, JSON.stringify(entry), 'utf-8');
  } catch { /* ignore — file cache is best-effort */ }
}

async function getRedis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  try {
    const { Redis } = await import('@upstash/redis');
    return new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
  } catch {
    return null;
  }
}

// Priority: Redis → file → memory
export async function cacheGet<T>(key: string): Promise<T | null> {
  const redis = await getRedis();
  if (redis) {
    try {
      const val = await redis.get<T>(key);
      return val ?? null;
    } catch {
      return null;
    }
  }

  const fromFile = await fileCacheGet<T>(key);
  if (fromFile !== null) {
    // Warm memory cache from file hit
    memoryCache.set(key, { value: fromFile, expiresAt: Date.now() + TTL_SECONDS * 1000 });
    return fromFile;
  }

  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value as T;
}

export async function cacheSet(key: string, value: any, ttlSeconds = TTL_SECONDS): Promise<void> {
  const redis = await getRedis();
  if (redis) {
    try {
      await redis.set(key, value, { ex: ttlSeconds });
    } catch { /* ignore */ }
    return;
  }

  // Write to both file and memory in parallel
  await Promise.all([
    fileCacheSet(key, value, ttlSeconds),
  ]);
  memoryCache.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
}
