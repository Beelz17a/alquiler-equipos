import './css/style.css';
import { renderEquiposSection } from './ui/equiposUI';
import { renderVehiculosSection } from './ui/vehiculosUI';
import { renderContratosSection } from './ui/contratosUI';
import { renderFacturasSection } from './ui/facturasUI';
import { getEquipos, saveEquipos } from './services/equipoService';
import { getVehiculos, saveVehiculos } from './services/vehiculoService';
import type { Equipo } from './models/Equipos';
import type { Vehiculo } from './models/Vehiculo';

let activeSection = 'vehiculos';

function initSampleData() {
  const equipos = getEquipos();
  if (equipos.length === 0) {
    const sampleEquipos: Equipo[] = [
      { id: 'EQ1', nombre: 'Generador A', tipo: 'Generador', pesoKg: 1200, volumenM3: 3.5, potenciaKW: 80, costoAlquilerDiario: 220, estado: 'Disponible' },
      { id: 'EQ2', nombre: 'UPS B', tipo: 'UPS', pesoKg: 500, volumenM3: 1.2, potenciaKW: 40, costoAlquilerDiario: 120, estado: 'Disponible' },
      { id: 'EQ3', nombre: 'Transformador C', tipo: 'Transformador', pesoKg: 900, volumenM3: 2.8, potenciaKW: 65, costoAlquilerDiario: 180, estado: 'Disponible' },
      { id: 'EQ4', nombre: 'Banco Baterías D', tipo: 'Banco de baterías', pesoKg: 400, volumenM3: 1.0, potenciaKW: 35, costoAlquilerDiario: 95, estado: 'Disponible' },
      { id: 'EQ5', nombre: 'Generador E', tipo: 'Generador', pesoKg: 700, volumenM3: 2.0, potenciaKW: 55, costoAlquilerDiario: 160, estado: 'Disponible' },
    ];
    saveEquipos(sampleEquipos);
  }

  const vehiculos = getVehiculos();
  if (vehiculos.length === 0) {
    const sampleVehiculos: Vehiculo[] = [
      { id: 'VH1', placa: 'GXE-4089', capacidadMaximaKg: 2500, capacidadVolumenM3: 6, tipoVehiculo: 'Camión', estado: 'Disponible' },
      { id: 'VH2', placa: 'FZB-7321', capacidadMaximaKg: 1800, capacidadVolumenM3: 4.5, tipoVehiculo: 'Furgón', estado: 'Disponible' },
      { id: 'VH3', placa: 'PLT-9120', capacidadMaximaKg: 3200, capacidadVolumenM3: 8, tipoVehiculo: 'Plataforma', estado: 'Disponible' },
    ];
    saveVehiculos(sampleVehiculos);
  }
}

function setActiveSection(section: string) {
  activeSection = section;
  renderApp();
}

function renderApp() {
  const app = document.getElementById('app');
  if (!app) {
    throw new Error('No se encontró el contenedor principal #app');
  }

  app.innerHTML = `
    <h1>Alquiler de Equipos Industriales</h1>
    <div class="workspace">
      <div class="file-tabs">
        <button data-section="vehiculos" class="file-tab ${activeSection === 'vehiculos' ? 'active' : ''}">Vehículos</button>
        <button data-section="equipos" class="file-tab ${activeSection === 'equipos' ? 'active' : ''}">Equipos</button>
        <button data-section="contratos" class="file-tab ${activeSection === 'contratos' ? 'active' : ''}">Contratos</button>
        <button data-section="facturas" class="file-tab ${activeSection === 'facturas' ? 'active' : ''}">Facturas</button>
      </div>
      <div class="workspace-panel">
        <div id="vehiculos-section" class="workspace-section ${activeSection === 'vehiculos' ? 'active' : ''}"></div>
        <div id="equipos-section" class="workspace-section ${activeSection === 'equipos' ? 'active' : ''}"></div>
        <div id="contratos-section" class="workspace-section ${activeSection === 'contratos' ? 'active' : ''}"></div>
        <div id="facturas-section" class="workspace-section ${activeSection === 'facturas' ? 'active' : ''}"></div>
      </div>
    </div>
  `;

  renderVehiculosSection();
  renderEquiposSection();
  renderContratosSection();
  renderFacturasSection();

  const tabs = app.querySelectorAll<HTMLButtonElement>('.file-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const section = tab.dataset.section;
      if (section) {
        setActiveSection(section);
      }
    });
  });
}

document.addEventListener('app-refresh', () => {
  renderApp();
});

window.addEventListener('DOMContentLoaded', () => {
  initSampleData();
  renderApp();
});
