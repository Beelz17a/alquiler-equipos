import { getArray, saveArray } from './storageService';
import type { Factura } from '../models/Factura';

const KEY = 'facturas';

export function getFacturas(): Factura[] {
  return getArray<Factura>(KEY);
}

export function saveFacturas(facturas: Factura[]): void {
  saveArray<Factura>(KEY, facturas);
}

export function addFactura(factura: Factura): void {
  const facturas = getFacturas();
  facturas.push(factura);
  saveFacturas(facturas);
}

export function removeFacturaByContratoId(contratoId: string): void {
  const facturas = getFacturas().filter((factura) => factura.contratoId !== contratoId);
  saveFacturas(facturas);
}

export function getFacturaByContratoId(contratoId: string): Factura | undefined {
  return getFacturas().find((factura) => factura.contratoId === contratoId);
}
