import { getArray, saveArray } from './storageService';
import type { Vehiculo, VehiculoEstado } from '../models/Vehiculo';

const KEY = 'vehiculos';

export function getVehiculos(): Vehiculo[] {
  return getArray<Vehiculo>(KEY);
}

export function saveVehiculos(vehiculos: Vehiculo[]): void {
  saveArray<Vehiculo>(KEY, vehiculos);
}

export function addVehiculo(vehiculo: Vehiculo): void {
  const vehiculos = getVehiculos();
  vehiculos.push(vehiculo);
  saveVehiculos(vehiculos);
}

export function updateVehiculo(updated: Vehiculo): void {
  const vehiculos = getVehiculos().map((vehiculo) => (vehiculo.id === updated.id ? updated : vehiculo));
  saveVehiculos(vehiculos);
}

export function getVehiculoById(id: string): Vehiculo | undefined {
  return getVehiculos().find((vehiculo) => vehiculo.id === id);
}

export function setVehiculoEstado(id: string, estado: VehiculoEstado): void {
  const vehiculos = getVehiculos().map((vehiculo) =>
    vehiculo.id === id
      ? {
          ...vehiculo,
          estado,
        }
      : vehiculo,
  );
  saveVehiculos(vehiculos);
}

export function getVehiculosDisponibles(): Vehiculo[] {
  return getVehiculos().filter((vehiculo) => vehiculo.estado === 'Disponible');
}
