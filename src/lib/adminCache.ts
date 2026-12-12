/**
 * Caché ligero en memoria con TTL y deduplicación de peticiones en vuelo
 * para reducir consultas repetidas a Supabase entre pestañas de /admin y hooks públicos.
 */

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cacheStore = new Map<string, CacheEntry<unknown>>();
const inFlightStore = new Map<string, Promise<unknown>>();

export const DEFAULT_CACHE_TTL_MS = 90_000; // 90 segundos

export function getCached<T>(key: string): T | undefined {
  const entry = cacheStore.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    cacheStore.delete(key);
    return undefined;
  }
  return entry.data as T;
}

export function setCached<T>(key: string, data: T, ttlMs: number = DEFAULT_CACHE_TTL_MS): void {
  cacheStore.set(key, {
    data,
    expiresAt: Date.now() + ttlMs,
  });
}

export function invalidateCache(key: string): void {
  cacheStore.delete(key);
}

export function invalidateCachePrefix(prefix: string): void {
  for (const key of cacheStore.keys()) {
    if (key.startsWith(prefix)) {
      cacheStore.delete(key);
    }
  }
}

export function clearAllCache(): void {
  cacheStore.clear();
  inFlightStore.clear();
}

export async function getOrFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs: number = DEFAULT_CACHE_TTL_MS
): Promise<T> {
  // En entornos de test (Vitest) evitamos compartir estado entre casos de prueba
  if (import.meta.env.MODE === 'test') {
    return fetcher();
  }

  const cached = getCached<T>(key);
  if (cached !== undefined) {
    return cached;
  }

  const existingPromise = inFlightStore.get(key) as Promise<T> | undefined;
  if (existingPromise) {
    return existingPromise;
  }

  const promise = fetcher()
    .then((data) => {
      setCached(key, data, ttlMs);
      inFlightStore.delete(key);
      return data;
    })
    .catch((err) => {
      inFlightStore.delete(key);
      throw err;
    });

  inFlightStore.set(key, promise);
  return promise;
}
