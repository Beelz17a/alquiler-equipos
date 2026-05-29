import { getArray, saveArray } from './storageService';
import type { Equipo, EquipoState } from '../models/Equipos';

const KEY = 'equipos';

export function getEquipos(): Equipo[] {
  return getArray<Equipo>(KEY);
}

export function saveEquipos(equipos: Equipo[]): void {
  saveArray<Equipo>(KEY, equipos);
}

export function addEquipo(equipo: Equipo): void {
  const equipos = getEquipos();
  equipos.push(equipo);
  saveEquipos(equipos);
}

export function updateEquipo(updated: Equipo): void {
  const equipos = getEquipos().map((equipo) => (equipo.id === updated.id ? updated : equipo));
  saveEquipos(equipos);
}

export function getEquipoById(id: string): Equipo | undefined {
  return getEquipos().find((equipo) => equipo.id === id);
}

export function setEquipoEstado(id: string, estado: EquipoState): void {
  const equipos = getEquipos().map((equipo) =>
    equipo.id === id
      ? {
          ...equipo,
          estado,
        }
      : equipo,
  );
  saveEquipos(equipos);
}

export function getEquiposDisponibles(): Equipo[] {
  return getEquipos().filter((equipo) => equipo.estado === 'Disponible');
}
