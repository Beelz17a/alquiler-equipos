import { getFacturas } from '../services/facturaService';
import { getContratos } from '../services/contratoService';
import { formatCurrency, formatDate } from '../utils/helpers';

export function renderFacturasSection(): void {
  const section = document.getElementById('facturas-section');
  if (!section) {
    return;
  }

  const facturas = getFacturas();
  const contratos = getContratos();

  section.innerHTML = `
    <section>
      <div class="section-header">
        <h2>Facturas Generadas</h2>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID Factura</th>
              <th>Contrato</th>
              <th>Fecha emisión</th>
              <th>Total equipos</th>
              <th>Total potencia</th>
              <th>Total pagar</th>
            </tr>
          </thead>
          <tbody>
            ${facturas
              .map((factura) => {
                const contrato = contratos.find((item) => item.id === factura.contratoId);
                return `
                  <tr>
                    <td>${factura.id}</td>
                    <td>${contrato ? contrato.cliente : factura.contratoId}</td>
                    <td>${formatDate(factura.fechaEmision)}</td>
                    <td>${factura.totalEquipos}</td>
                    <td>${factura.totalPotencia} KW</td>
                    <td>${formatCurrency(factura.totalPagar)}</td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}
