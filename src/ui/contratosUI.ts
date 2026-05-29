import { getContratos, addContrato, cancelContrato } from '../services/contratoService';
import { getVehiculosDisponibles, getVehiculoById } from '../services/vehiculoService';
import { getEquiposDisponibles, getEquipoById } from '../services/equipoService';
import { optimizarEquipos } from '../services/mochilaService';
import { addFactura, getFacturaByContratoId } from '../services/facturaService';
import { getDaysBetween, uuid, formatDate, formatCurrency, refreshUI, showMessage } from '../utils/helpers';
import { isValidString, isValidDateRange } from '../utils/validations';

export function renderContratosSection(): void {
  const section = document.getElementById('contratos-section');
  if (!section) {
    return;
  }

  const vehiculosDisponibles = getVehiculosDisponibles();
  const equiposDisponibles = getEquiposDisponibles();
  const contratos = getContratos();

  section.innerHTML = `
    <section>
      <div class="section-header">
        <h2>Contratos de Alquiler</h2>
      </div>
      <form id="contrato-form" class="grid-form">
        <label>
          Cliente
          <input name="cliente" type="text" required />
        </label>
        <label>
          Ubicación del proyecto
          <input name="ubicacion" type="text" required />
        </label>
        <label>
          Fecha inicio
          <input name="inicio" type="date" required />
        </label>
        <label>
          Fecha fin
          <input name="fin" type="date" required />
        </label>
        <label>
          Vehículo para transporte
          <select name="vehiculo" required>
            <option value="">Seleccione un vehículo</option>
            ${vehiculosDisponibles
              .map(
                (vehiculo) => `
              <option value="${vehiculo.id}">
                ${vehiculo.placa} — ${vehiculo.tipoVehiculo} (${vehiculo.capacidadMaximaKg} KG / ${vehiculo.capacidadVolumenM3.toFixed(1)} m³)
              </option>
            `,
              )
              .join('')}
          </select>
        </label>
        <div class="info-box">
          <h3>Equipos disponibles para optimizar</h3>
          <p>${equiposDisponibles.length} equipos disponibles</p>
        </div>
        <button type="submit">Optimizar y generar contrato</button>
      </form>
      <div id="contrato-message"></div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Contrato</th>
              <th>Cliente</th>
              <th>Vehículo</th>
              <th>Período</th>
              <th>Equipos</th>
              <th>Total Potencia</th>
              <th>Estado</th>
              <th>Factura</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            ${contratos
              .map((contrato) => {
                const vehiculo = getVehiculoById(contrato.vehiculoId);
                const seleccion = contrato.equipoIds.map((equipoId) => getEquipoById(equipoId)).filter(Boolean) as any[];
                return `
                <tr>
                  <td>${contrato.id}</td>
                  <td>${contrato.cliente}</td>
                  <td>${vehiculo ? vehiculo.placa : 'Sin vehículo'}</td>
                  <td>${formatDate(contrato.fechaInicio)} – ${formatDate(contrato.fechaFin)}</td>
                  <td>${seleccion.map((equipo) => equipo.nombre).join(', ') || '—'}</td>
                  <td>${seleccion.reduce((sum, equipo) => sum + equipo.potenciaKW, 0)} KW</td>
                  <td>${contrato.estado}</td>
                  <td>${formatCurrency(getFacturaByContratoId(contrato.id)?.totalPagar ?? 0)}</td>
                  <td>
                    ${contrato.estado === 'Activo' ? `<button data-id="${contrato.id}" class="cancel-contract">Cancelar</button>` : 'Cancelado'}
                  </td>
                </tr>
              `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const form = section.querySelector<HTMLFormElement>('#contrato-form');
  const message = section.querySelector<HTMLDivElement>('#contrato-message');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const cliente = String(formData.get('cliente') ?? '');
      const ubicacion = String(formData.get('ubicacion') ?? '');
      const inicio = String(formData.get('inicio') ?? '');
      const fin = String(formData.get('fin') ?? '');
      const vehiculoId = String(formData.get('vehiculo') ?? '');

      if (!isValidString(cliente) || !isValidString(ubicacion) || !isValidDateRange(inicio, fin) || !isValidString(vehiculoId)) {
        showMessage(message, 'Complete todos los campos con datos válidos.', 'error');
        return;
      }

      const vehiculo = getVehiculoById(vehiculoId);
      if (!vehiculo) {
        showMessage(message, 'Seleccione un vehículo válido.', 'error');
        return;
      }

      const disponibles = getEquiposDisponibles();
      const seleccion = optimizarEquipos(disponibles, vehiculo.capacidadMaximaKg, vehiculo.capacidadVolumenM3);
      if (seleccion.length === 0) {
        showMessage(message, 'No hay equipos disponibles que cumplan con las restricciones de transporte.', 'error');
        return;
      }

      const contrato = {
        id: uuid(),
        cliente,
        ubicacionProyecto: ubicacion,
        fechaInicio: inicio,
        fechaFin: fin,
        equipoIds: seleccion.map((equipo) => equipo.id),
        vehiculoId,
        estado: 'Activo' as const,
      };

      addContrato(contrato);

      const dias = getDaysBetween(inicio, fin);
      const totalPotencia = seleccion.reduce((sum, equipo) => sum + equipo.potenciaKW, 0);
      const totalPagar = seleccion.reduce((sum, equipo) => sum + equipo.costoAlquilerDiario, 0) * dias;

      addFactura({
        id: uuid(),
        contratoId: contrato.id,
        fechaEmision: new Date().toISOString().slice(0, 10),
        totalEquipos: seleccion.length,
        totalPotencia,
        totalPagar,
      });

      showMessage(message, 'Contrato y factura generados correctamente.', 'success');
      refreshUI();
    });
  }

  const cancelButtons = section.querySelectorAll<HTMLButtonElement>('.cancel-contract');
  cancelButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const contratoId = button.dataset.id;
      if (!contratoId) {
        return;
      }
      cancelContrato(contratoId);
      refreshUI();
    });
  });
}
