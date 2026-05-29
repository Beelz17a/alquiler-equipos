# Alquiler de Equipos Industriales

Proyecto de gestión de alquiler de equipos energéticos con Vite, TypeScript y localStorage.

## Descripción

Esta aplicación permite administrar vehículos, equipos, contratos y facturas para una empresa de alquiler de equipos industriales de respaldo eléctrico. Incluye un algoritmo de optimización que selecciona automáticamente los equipos que maximizan la potencia total sin exceder el límite de peso y volumen del vehículo.

## Tecnologías

- Vite
- TypeScript
- localStorage
- HTML, CSS, JavaScript

## Funcionalidades

- Gestión de vehículos de transporte
- Gestión de equipos energéticos
- Creación de contratos de alquiler
- Optimización automática de transporte y potencia (problema de mochila con dos restricciones)
- Generación de facturas
- Cancelación de contratos y liberación de equipos
- Interfaz con navegación tipo pestañas

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/TU_USUARIO/TU_REPO.git
cd alquiler-equipos
```

2. Instala dependencias:

```bash
npm install
```

## Uso

1. Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

2. Abre la URL que indica Vite en el navegador.

3. Navega entre las pestañas para gestionar vehículos, equipos, contratos y facturas.

## Construcción para producción

```bash
npm run build
```

## Estructura principal

- `src/main.ts` - inicialización de la app
- `src/models/` - definiciones de datos
- `src/services/` - lógica de almacenamiento y negocios
- `src/ui/` - renderizado de la interfaz
- `src/utils/` - utilidades generales
- `src/css/style.css` - estilos de la aplicación

## Notas

- Los datos se guardan en `localStorage`.
- El proyecto incluye datos de muestra iniciales para equipos y vehículos.
- La aplicación está lista para desplegar en cualquier servicio estático compatible con Vite.
