import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number as Uzbek Som: 1 250 000 soʻm
 */
export function formatUZS(amount: number): string {
  const rounded = Math.round(amount || 0);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} soʻm`;
}

/**
 * Format number with space thousands separator only
 */
export function formatNumber(value: number): string {
  return Math.round(value || 0)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Format ISO date string to DD.MM.YYYY
 */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '17.12.2026';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Convert Uzbek Latin string into clean URL slug
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/oʻ|o'|gʻ|g'|ʼ/g, (m) => {
      if (m.startsWith('o')) return 'o';
      if (m.startsWith('g')) return 'g';
      return '';
    })
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48) || 'mening-dokonim';
}

/**
 * Format Uzbek phone input to +998 XX XXX XX XX
 */
export function formatUzPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  let local = digits;
  if (local.startsWith('998')) {
    local = local.slice(3);
  }
  local = local.slice(0, 9);
  const p1 = local.slice(0, 2);
  const p2 = local.slice(2, 5);
  const p3 = local.slice(5, 7);
  const p4 = local.slice(7, 9);
  let res = '+998';
  if (p1) res += ` ${p1}`;
  if (p2) res += ` ${p2}`;
  if (p3) res += ` ${p3}`;
  if (p4) res += ` ${p4}`;
  return res;
}

export function generateOrderNumber(): string {
  const num = Math.floor(1050 + Math.random() * 8900);
  return `#UZ-${num}`;
}

export function generateId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
