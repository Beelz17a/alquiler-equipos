export type EquipoTipo = 'Generador' | 'UPS' | 'Transformador' | 'Banco de baterías';
export type EquipoState = 'Disponible' | 'Reservado' | 'Alquilado';

export interface Equipo {
  id: string;
  nombre: string;
  tipo: EquipoTipo;
  pesoKg: number;
  volumenM3: number;
  potenciaKW: number;
  costoAlquilerDiario: number;
  estado: EquipoState;
}
