# Dental Hub

Sistema web de administración para una clínica odontológica. Permite gestionar el acceso de personal, visualizar métricas en un dashboard y administrar citas de pacientes.

Este repositorio contiene el **frontend** del proyecto, desarrollado como **trabajo práctico** para la materia de **Ingeniería de Software**.

---

## Tabla de contenidos

- [Descripción del proyecto](#descripción-del-proyecto)
- [Metodología ágil](#metodología-ágil)
- [Funcionalidades](#funcionalidades)
- [Stack tecnológico](#stack-tecnológico)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Datos mock y credenciales de prueba](#datos-mock-y-credenciales-de-prueba)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Scripts disponibles](#scripts-disponibles)
- [Estado del backend](#estado-del-backend)
- [Roadmap](#roadmap)

---

## Descripción del proyecto

**Dental Hub** es una aplicación pensada para digitalizar la operación diaria de una clínica dental: inicio de sesión del personal, panel de indicadores y gestión de citas.

El diseño de interfaz fue prototipado en **Figma** y luego implementado con **React** y **Next.js**. En esta etapa el sistema funciona de forma **autónoma**, sin depender de un servidor backend: todos los datos se cargan desde archivos JSON y se persisten parcialmente en el navegador (`localStorage`) para simular un flujo real de uso.

> **Nota:** El backend (API, base de datos y autenticación real) se encuentra **en desarrollo**. Este frontend está preparado para integrarse en una fase posterior.

---

## Metodología ágil

El proyecto se organizó siguiendo prácticas de **metodologías ágiles** (Scrum/Kanban), con planificación por iteraciones, priorización de historias de usuario y seguimiento visual del avance.

| Artefacto | Descripción |
|-----------|-------------|
| **Backlog** | Historias de usuario para login, dashboard, citas y modal de agendamiento |
| **Sprints / iteraciones** | Entregas incrementales del frontend mock |
| **Daily / revisión** | Validación de avance y ajustes de diseño según feedback |
| **Tablero Kanban** | Seguimiento de tareas por estado (*Por hacer → En progreso → Hecho*) |

### Tablero del proyecto

> Reemplazá el enlace de abajo con la URL de tu tablero (Trello, Jira, GitHub Projects, Notion, etc.).

**[Ver tablero del proyecto →](https://trello.com/b/TU_TABLERO_AQUI)**

---

## Funcionalidades

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| **Login** | `/login` | Autenticación con tipo y número de documento + contraseña. Opción de recordar documento. |
| **Dashboard** | `/dashboard` | Resumen de citas y pacientes, gráfico de tendencias y actividad reciente. |
| **Citas** | `/citas` | Listado de citas con filtros básicos y acceso al modal de nueva cita. |
| **Nueva cita** | Modal en `/citas` | Formulario para agendar cita con datos del paciente y especialidad. |
| **Pacientes / Reportes** | `/pacientes`, `/reportes` | Placeholders — redirigen al dashboard (próximas iteraciones). |

---

## Stack tecnológico

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,js,tailwind" alt="Next.js, React, JavaScript, Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Recharts-3-8884d8?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Recharts" />
  <img src="https://img.shields.io/badge/Lucide_Icons-Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white" alt="Lucide React" />
  <img src="https://img.shields.io/badge/ESLint-9-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
</p>

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| [Next.js 16](https://nextjs.org/) | Framework React con App Router, routing y optimizaciones |
| [React 19](https://react.dev/) | Componentes de interfaz y manejo de estado |
| [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript) | Lenguaje principal del frontend |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos utilitarios y diseño responsive |
| [Recharts](https://recharts.org/) | Gráfico de líneas en el dashboard |
| [Lucide React](https://lucide.dev/) | Iconografía de la interfaz |
| [ESLint](https://eslint.org/) | Linting y buenas prácticas de código |

---

## Requisitos previos

Antes de levantar el proyecto en local, asegurate de tener instalado:

| Requisito | Versión recomendada |
|-----------|---------------------|
| [Node.js](https://nodejs.org/) | **18.x** o superior (probado con v24.x) |
| [npm](https://www.npmjs.com/) | **9.x** o superior (incluido con Node.js) |
| Navegador moderno | Chrome, Firefox, Edge o Safari (última versión) |
| Git | Para clonar el repositorio |

Verificá las versiones instaladas:

```bash
node -v
npm -v
```

---

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/dental-hub.git
cd dental-hub
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en **[http://localhost:3000](http://localhost:3000)**.

### 4. Build de producción (opcional)

```bash
npm run build
npm start
```

---

## Datos mock y credenciales de prueba

> **Importante:** Ningún dato del sistema proviene de un backend real. Todo está **mockeado** para pruebas y demostración del flujo de usuario.

### Archivos de datos (`/data`)

| Archivo | Contenido |
|---------|-----------|
| `users.json` | Usuarios habilitados para iniciar sesión |
| `appointments.json` | Citas precargadas |
| `doctors.json` | Profesionales de la clínica |
| `specialties.json` | Especialidades odontológicas |
| `dashboard.json` | Estadísticas, datos del gráfico y actividad reciente |

### Persistencia local

- La **sesión de usuario** se guarda en `localStorage` al iniciar sesión.
- Las **citas nuevas** creadas desde el modal se almacenan en `localStorage` y se muestran junto a las citas mock.

### Credenciales de demo

| Documento | Número | Contraseña | Rol |
|-----------|--------|------------|-----|
| DNI | `12345678` | `123456` | Admin |
| DNI | `87654321` | `654321` | Recepcionista |

---

## Estructura del proyecto

```
dental-hub/
├── app/                    # Rutas y páginas (App Router)
│   ├── login/              # Pantalla de inicio de sesión
│   └── (app)/              # Rutas protegidas (dashboard, citas, etc.)
├── components/             # Componentes reutilizables (Navbar, Modal, Chart…)
├── context/                # Context API (auth y citas)
├── data/                   # Datos mock en JSON
├── lib/                    # Utilidades y helpers
└── public/                 # Assets estáticos (logo, imágenes)
```

---

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con hot reload |
| `npm run build` | Compila la aplicación para producción |
| `npm start` | Sirve el build de producción |
| `npm run lint` | Ejecuta ESLint sobre el código |

---

## Estado del backend

El **backend aún está en desarrollo**. Funcionalidades que dependen de él y se implementarán en futuras iteraciones:

- Autenticación real con tokens / sesiones server-side
- CRUD de citas, pacientes y doctores contra base de datos
- Validación de datos en servidor
- Reportes y exportación
- Integración con notificaciones (recordatorios de cita)

El frontend actual simula estos flujos con datos estáticos y estado local para permitir pruebas de interfaz y validación de requerimientos funcionales.

---

## Roadmap

- [ ] Integración con API REST del backend
- [ ] Módulo de **Pacientes** (alta, edición, historial)
- [ ] Módulo de **Reportes** (filtros, exportación PDF/Excel)
- [ ] Recuperación de contraseña funcional
- [ ] Tests automatizados (unitarios y E2E)
- [ ] Despliegue en entorno de staging

---

## Licencia

Proyecto académico — uso educativo. Consultar con el equipo docente antes de cualquier uso comercial.
