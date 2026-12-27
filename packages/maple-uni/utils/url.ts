const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export type QueryValue = string | number | boolean | null | undefined;

export function buildQuery(params: Record<string, QueryValue | QueryValue[]>): string {
  const pairs: string[] = [];

  for (const key of Object.keys(params)) {
    const raw = params[key];
    if (raw === undefined || raw === null || raw === '') continue;

    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (item === undefined || item === null || item === '') continue;
        pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(item))}`);
      }
    } else {
      pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(raw))}`);
    }
  }

  return pairs.join('&');
}

export function parseQuery(urlOrSearch: string): Record<string, string> {
  const result: Record<string, string> = {};
  const queryStart = urlOrSearch.indexOf('?');
  const raw = queryStart >= 0 ? urlOrSearch.slice(queryStart + 1) : urlOrSearch;
  const clean = raw.split('#')[0].trim();
  if (!clean) return result;

  for (const part of clean.split('&')) {
    if (!part) continue;
    const eqIndex = part.indexOf('=');
    const rawKey = eqIndex >= 0 ? part.slice(0, eqIndex) : part;
    const rawVal = eqIndex >= 0 ? part.slice(eqIndex + 1) : '';
    const key = decodeURIComponent(rawKey.replace(/\+/g, ' '));
    if (!key || FORBIDDEN_KEYS.has(key)) continue;
    result[key] = decodeURIComponent(rawVal.replace(/\+/g, ' '));
  }

  return result;
}

export function appendQuery(path: string, params: Record<string, QueryValue | QueryValue[]>): string {
  const qs = buildQuery(params);
  if (!qs) return path;
  const [base, hash] = path.split('#');
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}${qs}${hash ? `#${hash}` : ''}`;
}
