export type VehiculoTipo = 'Camión' | 'Furgón' | 'Plataforma';
export type VehiculoEstado = 'Disponible' | 'En uso';

export interface Vehiculo {
  id: string;
  placa: string;
  capacidadMaximaKg: number;
  capacidadVolumenM3: number;
  tipoVehiculo: VehiculoTipo;
  estado: VehiculoEstado;
}
