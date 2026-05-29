export function getArray<T>(key: string): T[] {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function saveArray<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}
