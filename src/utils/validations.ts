export function isValidString(value: string): boolean {
  return value.trim().length > 0;
}

export function isPositiveNumber(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function isValidDateRange(start: string, end: string): boolean {
  const inicio = new Date(start);
  const fin = new Date(end);
  return inicio <= fin;
}
