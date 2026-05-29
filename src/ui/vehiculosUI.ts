import { addVehiculo, getVehiculos } from '../services/vehiculoService';
import { vehiculoTipos } from '../utils/enums';
import { isValidString, isPositiveNumber } from '../utils/validations';
import { uuid, showMessage, refreshUI } from '../utils/helpers';

export function renderVehiculosSection(): void {
  const section = document.getElementById('vehiculos-section');
  if (!section) {
    return;
  }

  section.innerHTML = `
    <section>
      <div class="section-header">
        <h2>Vehículos de Transporte</h2>
      </div>
      <form id="vehiculo-form" class="grid-form">
        <label>
          Placa
          <input name="placa" type="text" required />
        </label>
        <label>
          Capacidad máxima (KG)
          <input name="peso" type="number" min="1" step="1" required />
        </label>
        <label>
          Capacidad volumen (m³)
          <input name="volumen" type="number" min="0.1" step="0.1" required />
        </label>
        <label>
          Tipo de vehículo
          <select name="tipo" required>
            ${vehiculoTipos.map((tipo) => `<option value="${tipo}">${tipo}</option>`).join('')}
          </select>
        </label>
        <button type="submit">Agregar vehículo</button>
      </form>
      <div id="vehiculo-message"></div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Placa</th>
              <th>Tipo</th>
              <th>Peso máximo</th>
              <th>Volumen máximo</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${getVehiculos()
              .map(
                (vehiculo) => `
              <tr>
                <td>${vehiculo.placa}</td>
                <td>${vehiculo.tipoVehiculo}</td>
                <td>${vehiculo.capacidadMaximaKg} KG</td>
                <td>${vehiculo.capacidadVolumenM3.toFixed(1)} m³</td>
                <td>${vehiculo.estado}</td>
              </tr>
            `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const form = section.querySelector<HTMLFormElement>('#vehiculo-form');
  const message = section.querySelector<HTMLDivElement>('#vehiculo-message');
  if (!form || !message) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const placa = String(formData.get('placa') ?? '');
    const peso = Number(formData.get('peso'));
    const volumen = Number(formData.get('volumen'));
    const tipo = String(formData.get('tipo')) as string;

    if (!isValidString(placa) || !isPositiveNumber(peso) || !isPositiveNumber(volumen)) {
      showMessage(message, 'Por favor complete todos los datos correctamente.', 'error');
      return;
    }

    addVehiculo({
      id: uuid(),
      placa,
      capacidadMaximaKg: peso,
      capacidadVolumenM3: volumen,
      tipoVehiculo: tipo as any,
      estado: 'Disponible',
    });

    showMessage(message, 'Vehículo agregado correctamente.', 'success');
    refreshUI();
  });
}
