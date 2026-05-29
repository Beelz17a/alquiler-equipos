import { getArray, saveArray } from './storageService';
import type { Contrato } from '../models/Contrato';
import { getEquipoById, setEquipoEstado } from './equipoService';
import { setVehiculoEstado } from './vehiculoService';
import { removeFacturaByContratoId } from './facturaService';

const KEY = 'contratos';

export function getContratos(): Contrato[] {
  return getArray<Contrato>(KEY);
}

export function saveContratos(contratos: Contrato[]): void {
  saveArray<Contrato>(KEY, contratos);
}

export function addContrato(contrato: Contrato): void {
  contrato.equipoIds.forEach((equipoId) => {
    const equipo = getEquipoById(equipoId);
    if (equipo && equipo.estado === 'Disponible') {
      setEquipoEstado(equipoId, 'Reservado');
    }
  });

  setVehiculoEstado(contrato.vehiculoId, 'En uso');

  const contratos = getContratos();
  contratos.push(contrato);
  saveContratos(contratos);
}

export function cancelContrato(id: string): void {
  const contratos = getContratos();
  const contrato = contratos.find((item) => item.id === id);
  if (!contrato || contrato.estado === 'Cancelado') {
    return;
  }

  contrato.estado = 'Cancelado';

  contrato.equipoIds.forEach((equipoId) => {
    const equipo = getEquipoById(equipoId);
    if (equipo && (equipo.estado === 'Reservado' || equipo.estado === 'Alquilado')) {
      setEquipoEstado(equipoId, 'Disponible');
    }
  });

  setVehiculoEstado(contrato.vehiculoId, 'Disponible');
  saveContratos(contratos);
  removeFacturaByContratoId(id);
}
