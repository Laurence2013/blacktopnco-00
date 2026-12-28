export const MS_PER_DAY = 86_400_000;
export const ISO_DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseIsoDateUtcMs(dateStr: string): number | null {
  const match = ISO_DATE_ONLY_PATTERN.exec(dateStr);
  if (!match) return null
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  return Date.UTC(year, month - 1, day);
}

export function toUtcDayStartMs(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}
