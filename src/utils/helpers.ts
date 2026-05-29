export function getDaysBetween(fechaInicio: string, fechaFin: string): number {
  const inicio = new Date(fechaInicio);
  const fin = new Date(fechaFin);
  const diff = Math.ceil((fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(diff + 1, 1);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('es-EC');
}

export function uuid(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 10);
}

export function refreshUI(): void {
  document.dispatchEvent(new CustomEvent('app-refresh'));
}

export function showMessage(container: HTMLElement, message: string, type: 'success' | 'error' = 'success'): void {
  const alert = document.createElement('div');
  alert.className = `message ${type}`;
  alert.textContent = message;
  container.innerHTML = '';
  container.appendChild(alert);
  setTimeout(() => {
    if (container.contains(alert)) {
      container.removeChild(alert);
    }
  }, 5000);
}
