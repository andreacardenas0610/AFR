# 🚀 AhorraFácil: Financial Dashboard & Multiverse Explorer

**AhorraFácil** no es simplemente una herramienta de gestión; es una plataforma web de alto rendimiento fundamentada en una arquitectura modular de "Feature-First" (orientada a funcionalidades). Este enfoque arquitectónico permite un desacoplamiento total entre dominios, facilitando la escalabilidad horizontal del código y garantizando que cada módulo —desde la autenticación hasta el panel de control— sea independiente, testeable y fácil de mantener.

La aplicación logra una convergencia técnica única al integrar dos ecosistemas aparentemente opuestos:

Motor de Inteligencia Financiera: Una herramienta avanzada de gestión de finanzas personales que utiliza el estado de React de forma intensiva para procesar flujos de caja en tiempo real. Implementa algoritmos de cálculo optimizados mediante memoización (useMemo), permitiendo un análisis instantáneo de ingresos, egresos y balance neto sin penalizar el rendimiento del hilo principal (Main Thread). Además, garantiza la integridad de la información mediante una capa de persistencia híbrida, asegurando que los datos del usuario sobrevivan a ciclos de recarga y sesiones prolongadas.

Módulo de Exploración Multiversal (Rick & Morty API): Un explorador dinámico de datos asíncronos que interactúa con APIs REST de terceros. Este módulo demuestra un dominio avanzado en el manejo de ciclos de vida asíncronos, gestión de estados de carga (loading states) y tratamiento de errores. La interfaz se apoya en un sistema de diseño responsivo de última generación, utilizando una rejilla (Grid) personalizada que se adapta fluidamente a cualquier resolución de pantalla, desde dispositivos móviles compactos hasta monitores Ultra-Wide de alta densidad.

En su conjunto, AhorraFácil sirve como un escaparate de mejores prácticas en el desarrollo moderno de software: desde la limpieza de advertencias en el DOM mediante el uso de MUI SlotProps, hasta la implementación de una jerarquía de componentes atómicos que prioriza la experiencia de usuario (UX) y la excelencia técnica.

---

## 📂 Estructura del Proyecto (Architecture)

El proyecto está organizado siguiendo una metodología de **Dominios Funcionales**, lo que garantiza que la lógica, los componentes y los servicios estén desacoplados y sean fáciles de mantener.

```text
AHORRAFACIL/
├── dist/               # Build de producción
├── node_modules/       # Dependencias del proyecto
├── public/             # Recursos estáticos públicos
├── server/             # Backend (Node.js/Express)
│   ├── .env            # Variables de entorno
│   ├── server.js       # Punto de entrada del servidor
│   └── package.json    
└── src/
    ├── assets/         # Multimedia y estilos base
    ├── context/        # AuthContext.jsx (Estado global)
    ├── feature/        # Lógica de negocio por características
    │   ├── api/        # Integraciones externas
    │   ├── auth/       # Módulo de Autenticación (Login/Registro)
    │   │   ├── campanents/
    │   │   ├── pages/
    │   │   └── services/
    │   ├── dashboard/  # Panel de Control Financiero
    │   │   ├── campanents/
    │   │   ├── haats/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   └── Dashboard.jsx
    │   ├── layout/     # Estructura Global (Navbar, Footer, Landing)
    │   │   ├── campanents/ (footer.jsx, Landing.jsx, Navbar.jsx, Pricing.jsx)
    │   └── shared/     # Componentes compartidos y API Rick & Morty
    │       ├── campanents/ (ApiCharacter.jsx, RickMorty.jsx)
    ├── haats/          # Custom Hooks de la aplicación (useAuth.js)
    ├── pages/          # Vistas generales
    ├── services/       # Api.js (Cliente Axios centralizado)
    ├── theme/          # Configuración de Material UI Theme
    ├── App.jsx         # Orquestador de rutas y componentes
    └── main.jsx        # Punto de entrada de React
🛠️ Stack Tecnológico
Frontend: React 18 impulsado por Vite para una experiencia de desarrollo instantánea.

UI Framework: Material UI (MUI) v6, utilizando un sistema de diseño basado en tokens.

Data Fetching: Axios para la comunicación asíncrona con REST APIs.

Estado Global: React Context API para la gestión de autenticación.

Persistencia: LocalStorage API para salvaguardar movimientos financieros.

🔧 Optimizaciones Técnicas Realizadas
Durante el ciclo de desarrollo, se aplicaron las siguientes soluciones de ingeniería para garantizar un código limpio y libre de advertencias:

MUI SlotProps Migration: Se sustituyeron las antiguas props InputProps y InputLabelProps por el nuevo estándar slotProps de MUI v6, evitando el filtrado de atributos no reconocidos al DOM.

Grid System Refactor: Limpieza de propiedades booleanas en componentes Grid para cumplir con las estrictas validaciones de React 18.

Performance Memoization: Implementación de useMemo en el Dashboard para procesar balances y estadísticas solo cuando los movimientos cambian, optimizando el renderizado.

Modularidad: Extracción de lógica repetitiva en la carpeta haats/ (Custom Hooks) y centralización de servicios en services/.

📋 Funcionalidades Principales
💹 Gestión Financiera
Engine de Movimientos: Registro de ingresos y gastos con categorización visual.

Balance en Tiempo Real: Visualización de salud financiera mediante indicadores dinámicos.

Historial Persistente: CRUD completo de movimientos con persistencia tras recarga.

🌌 Rick & Morty Explorer
Consumo de API: Integración con rickandmortyapi.com.

UI Dinámica: Sistema de tarjetas con grid de 5 columnas optimizado para monitores de alta resolución.

Buscador Inteligente: Filtrado de personajes por nombre con estados reactivos.

🚀 Guía de Instalación
Cliente (Frontend)
Clonar repositorio: git clone <url-repo>

Instalar dependencias: npm install

Lanzar entorno de desarrollo: npm run dev

Servidor (Backend)
Navegar a la carpeta: cd server

Instalar dependencias: npm install

Iniciar servidor: npm start
👤 Información del Autor
Este proyecto fue concebido, diseñado y desarrollado íntegramente por:

Dayana Andrea Cárdenas Gómez
Frontend Developer & Software Architecture Enthusiast

Rol en el proyecto: Arquitecta de Software, Desarrolladora Frontend Senior y Diseñadora de UI.

Especialidad: Creación de interfaces escalables con React, optimización de rendimiento en aplicaciones SPA y diseño de sistemas basados en componentes.

Enfoque técnico: Durante el desarrollo de AhorraFácil, mi prioridad fue la implementación de una arquitectura limpia (Clean Architecture) y la resolución de conflictos técnicos complejos relacionados con la actualización de librerías como Material UI v6 y React 18.

🛠️ Hard Skills aplicadas en este proyecto:
Core: React 18 (Hooks, Context API, Memoización).

Styling: Material UI v6 (Custom Theming, SlotProps, Grid System).

Networking: Integración de APIs REST con Axios y manejo de estados asíncronos.

Tooling: Vite, ESLint, Git/GitHub y LocalStorage Persistence.