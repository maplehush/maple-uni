export interface FormatPriceOptions {
  /** 小数位数，默认 2 */
  decimals?: number;
  /** 是否开启千分位分隔，默认 true */
  thousands?: boolean;
  /** 货币前缀，默认 ''（可传 '¥'） */
  symbol?: string;
  /** 输入单位是否为“分”，默认 false */
  fromCents?: boolean;
}

export function formatPrice(value: number | string, options: FormatPriceOptions = {}): string {
  const { decimals = 2, thousands = true, symbol = '', fromCents = false } = options;
  const num = Number(value);
  if (!Number.isFinite(num)) return `${symbol}0.${'0'.repeat(Math.max(0, decimals))}`;

  const normalized = fromCents ? num / 100 : num;
  const sign = normalized < 0 ? '-' : '';
  const fixed = Math.abs(normalized).toFixed(Math.max(0, decimals));
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = thousands ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : intPart;

  return `${sign}${symbol}${decPart !== undefined ? `${formattedInt}.${decPart}` : formattedInt}`;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatDate(input: Date | number | string, pattern = 'YYYY-MM-DD HH:mm:ss'): string {
  const date =
    input instanceof Date
      ? input
      : typeof input === 'string' && /^\d{4}-\d{2}-\d{2}/.test(input)
        ? new Date(input.replace(/-/g, '/'))
        : new Date(input);

  if (Number.isNaN(date.getTime())) return '';

  const tokens: Record<string, string> = {
    YYYY: String(date.getFullYear()),
    MM: pad2(date.getMonth() + 1),
    DD: pad2(date.getDate()),
    HH: pad2(date.getHours()),
    mm: pad2(date.getMinutes()),
    ss: pad2(date.getSeconds()),
  };

  return pattern.replace(/YYYY|MM|DD|HH|mm|ss/g, (key) => tokens[key]);
}

export function maskPhone(phone: string): string {
  const clean = phone.trim();
  if (!/^1\d{10}$/.test(clean)) return clean;
  return `${clean.slice(0, 3)}****${clean.slice(7)}`;
}

export function maskName(name: string): string {
  const clean = name.trim();
  if (clean.length <= 1) return clean;
  if (clean.length === 2) return `${clean[0]}*`;
  return `${clean[0]}${'*'.repeat(clean.length - 2)}${clean[clean.length - 1]}`;
}

export function maskIdCard(idCard: string): string {
  const clean = idCard.trim();
  if (clean.length < 10) return clean;
  return `${clean.slice(0, 6)}${'*'.repeat(clean.length - 10)}${clean.slice(-4)}`;
}
