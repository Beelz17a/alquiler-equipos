import type { Equipo } from '../models/Equipos';

export function optimizarEquipos(equipos: Equipo[], maxPeso: number, maxVolumen: number): Equipo[] {
  let mejorPotencia = -1;
  let mejorSeleccion: Equipo[] = [];

  const n = equipos.length;
  const totalCombinaciones = 1 << n;

  for (let mask = 0; mask < totalCombinaciones; mask += 1) {
    let peso = 0;
    let volumen = 0;
    let potencia = 0;
    const seleccion: Equipo[] = [];

    for (let i = 0; i < n; i += 1) {
      if ((mask >> i) & 1) {
        const equipo = equipos[i];
        peso += equipo.pesoKg;
        volumen += equipo.volumenM3;
        potencia += equipo.potenciaKW;
        seleccion.push(equipo);
      }
    }

    if (peso <= maxPeso && volumen <= maxVolumen && potencia > mejorPotencia) {
      mejorPotencia = potencia;
      mejorSeleccion = seleccion;
    }
  }

  return mejorSeleccion;
}
