import { addEquipo, getEquipos } from '../services/equipoService';
import { equipoTipos } from '../utils/enums';
import { isValidString, isPositiveNumber } from '../utils/validations';
import { formatCurrency, refreshUI, showMessage, uuid } from '../utils/helpers';

export function renderEquiposSection(): void {
  const section = document.getElementById('equipos-section');
  if (!section) {
    return;
  }

  section.innerHTML = `
    <section>
      <div class="section-header">
        <h2>Equipos Energéticos</h2>
      </div>
      <form id="equipo-form" class="grid-form">
        <label>
          Nombre
          <input name="nombre" type="text" required />
        </label>
        <label>
          Tipo
          <select name="tipo" required>
            ${equipoTipos.map((tipo) => `<option value="${tipo}">${tipo}</option>`).join('')}
          </select>
        </label>
        <label>
          Peso (KG)
          <input name="peso" type="number" min="1" step="1" required />
        </label>
        <label>
          Volumen (m³)
          <input name="volumen" type="number" min="0.1" step="0.1" required />
        </label>
        <label>
          Potencia (KW)
          <input name="potencia" type="number" min="1" step="1" required />
        </label>
        <label>
          Costo alquiler diario
          <input name="costo" type="number" min="1" step="0.1" required />
        </label>
        <button type="submit">Agregar equipo</button>
      </form>
      <div id="equipo-message"></div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Equipo</th>
              <th>Tipo</th>
              <th>Peso</th>
              <th>Volumen</th>
              <th>Potencia</th>
              <th>Costo / día</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${getEquipos()
              .map(
                (equipo) => `
              <tr>
                <td>${equipo.nombre}</td>
                <td>${equipo.tipo}</td>
                <td>${equipo.pesoKg} KG</td>
                <td>${equipo.volumenM3.toFixed(1)} m³</td>
                <td>${equipo.potenciaKW} KW</td>
                <td>${formatCurrency(equipo.costoAlquilerDiario)}</td>
                <td>${equipo.estado}</td>
              </tr>
            `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  const form = section.querySelector<HTMLFormElement>('#equipo-form');
  const message = section.querySelector<HTMLDivElement>('#equipo-message');
  if (!form || !message) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const nombre = String(formData.get('nombre') ?? '');
    const tipo = String(formData.get('tipo') ?? 'Generador');
    const peso = Number(formData.get('peso'));
    const volumen = Number(formData.get('volumen'));
    const potencia = Number(formData.get('potencia'));
    const costo = Number(formData.get('costo'));

    if (!isValidString(nombre) || !isPositiveNumber(peso) || !isPositiveNumber(volumen) || !isPositiveNumber(potencia) || !isPositiveNumber(costo)) {
      showMessage(message, 'Complete todos los campos con valores válidos.', 'error');
      return;
    }

    addEquipo({
      id: uuid(),
      nombre,
      tipo: tipo as any,
      pesoKg: peso,
      volumenM3: volumen,
      potenciaKW: potencia,
      costoAlquilerDiario: costo,
      estado: 'Disponible',
    });

    showMessage(message, 'Equipo agregado correctamente.', 'success');
    refreshUI();
  });
}
