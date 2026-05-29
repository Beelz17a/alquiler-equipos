export type ContratoEstado = 'Activo' | 'Cancelado';

export interface Contrato {
  id: string;
  cliente: string;
  ubicacionProyecto: string;
  fechaInicio: string;
  fechaFin: string;
  equipoIds: string[];
  vehiculoId: string;
  estado: ContratoEstado;
}
