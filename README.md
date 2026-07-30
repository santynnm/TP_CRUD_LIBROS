# 📚 Gestión de Libros con React

**Trabajo practico UTN - Facultad Regional Córdoba (FRC)**  
Materia: Desarrollo de Software (DDS)  


---

## Descripción General

Este proyecto nació como una ejercitación práctica integral de la materia Desarrollo de Software en la UTN Facultad Regional Córdoba. La idea era simple: construir un sistema real, de punta a punta, que permitiera gestionar un catálogo de libros.

Del lado del frontend trabajé con React, aplicando componentes funcionales, hooks (useState, useEffect) y comunicación HTTP con Axios. Del lado del servidor armé una API RESTful con Node.js, Express y Sequelize usando SQLite como base de datos.

El resultado es una aplicación que permite listar, buscar, agregar, editar y eliminar libros, con una interfaz limpia usando Bootstrap 5 y una arquitectura clara separada en capas. Más que el producto final, lo valioso del proceso fue entender cómo se conectan todas las piezas de una aplicación fullstack moderna.

El usuario puede:
- Ver el listado completo de libros al cargar la aplicación.
- Buscar libros por título en tiempo real (parcial, sin distinguir mayúsculas).
- Agregar nuevos libros mediante un formulario validado.
- Editar un libro existente con el formulario precargado con sus datos actuales.
- Eliminar un libro con confirmación previa.

---

## Arquitectura de la Solución

El proyecto sigue una arquitectura **cliente–servidor desacoplada** con dos carpetas independientes en la raíz:

```
proyecto/
├── backend/     ← API RESTful (Node.js + Express + Sequelize + SQLite)
└── frontend/    ← SPA React (Vite + Axios + Bootstrap 5)
```

### Diagrama de Componentes (Frontend)

```
main.jsx
  └── App.jsx
        └── LibrosPage.jsx          ← Componente principal (estado global)
              ├── [barra de búsqueda]
              ├── LibroForm.jsx      ← Formulario de alta y edición
              └── LibrosTable.jsx   ← Tabla con filas y botones de acción
```

### Flujo de datos

```
Usuario
  │
  ▼
LibrosPage.jsx  ──── estado: libros[], searchTerm, showForm, editingBook
  │   │
  │   ├─► LibrosTable.jsx   recibe: libros[], onEdit(), onDelete()
  │   │         └─► filas generadas con .map()
  │   │               └─► botones: onEdit(libro) / onDelete(id)
  │   │
  │   └─► LibroForm.jsx     recibe: bookToEdit, onSave(), onCancel()
  │             └─► handleSubmit() → POST /api/libros
  │                              → PUT  /api/libros/:id
  │
  ▼
Backend (Node.js + Express)
  ├── GET    /api/libros
  ├── GET    /api/libros?search=term
  ├── GET    /api/libros/:id
  ├── POST   /api/libros
  ├── PUT    /api/libros/:id
  └── DELETE /api/libros/:id
        └── Sequelize (ORM)
              └── SQLite (base de datos)
```

### Estructura del Backend

```
backend/
├── app.js                  ← Punto de entrada, configura Express e inicia el servidor
├── package.json
├── config/
│   └── database.js         ← Configuración de Sequelize con SQLite
├── models/
│   └── Libro.js            ← Modelo con IdLibro, Titulo, Autor, AnioPublicacion
├── routes/
│   └── libros.js           ← Endpoints CRUD de la API
└── seeders/
    └── seed.js             ← 40 libros iniciales (se insertan solo si la tabla está vacía)
```

### Etapas implementadas

| Etapa | Funcionalidad | Componentes involucrados |
|-------|--------------|--------------------------|
| 1 | Consulta y listado de libros + búsqueda por título | `LibrosPage`, `LibrosTable` |
| 2 | Alta de libros (formulario POST) | `LibrosPage`, `LibroForm` |
| 3 | Modificación (PUT) y baja (DELETE) | `LibrosPage`, `LibroForm`, `LibrosTable` |

---

## Tecnologías y Herramientas

### Frontend
| Tecnología | Versión | Uso |
|---|---|---|
| React | 18.x | Framework de UI con componentes funcionales |
| Vite | 6.x | Bundler y servidor de desarrollo |
| Axios | 1.7.x | Cliente HTTP para comunicación con el backend |
| Bootstrap 5 | 5.3.3 | Estilos y componentes visuales (vía CDN) |
| JavaScript (ES2022) | — | Lenguaje base del frontend |

### Backend
| Tecnología | Versión | Uso |
|---|---|---|
| Node.js | 18.x | Entorno de ejecución |
| Express.js | 4.x | Framework HTTP y definición de rutas |
| Sequelize | 6.x | ORM para manejo de la base de datos |
| SQLite | — | Base de datos liviana basada en archivo |
| Nodemon | 3.x | Reinicio automático en desarrollo |
| CORS | 2.x | Permite peticiones cross-origin desde el frontend |

### Entorno de desarrollo
| Herramienta | Uso |
|---|---|
| Visual Studio Code | Editor de código |
| npm | Gestor de paquetes |
| Git | Control de versiones |

### Hooks de React utilizados

- **`useState`** — manejo del estado local: lista de libros, término de búsqueda, visibilidad del formulario, libro en edición, campos del formulario, errores, estado de carga.
- **`useEffect`** — efectos secundarios: carga inicial de datos, recarga ante cambios en `searchTerm`, precarga del formulario al cambiar `bookToEdit`.

---

## Instrucciones para Ejecutar el Proyecto

### Requisitos previos

- Node.js v18 o superior instalado.
- npm v9 o superior.
- Visual Studio Code (recomendado).

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd proyecto
```

### 2. Instalar dependencias e iniciar el backend

```bash
cd backend
npm install
npm run dev
```

> El servidor queda escuchando en `http://localhost:3000`.  
> Al primer inicio crea automáticamente la base de datos SQLite y la puebla con 40 libros.

### 3. Instalar dependencias e iniciar el frontend

Abrí **una segunda terminal** sin cerrar la del backend:

```bash
cd frontend
npm install
npm run dev
```

> El frontend queda disponible en `http://localhost:5173`.

### 4. Abrir la aplicación

```
http://localhost:5173
```

Deberías ver el listado de los 40 libros iniciales cargado automáticamente.

---

### Resumen de comandos

```bash
# Terminal 1 — Backend
cd backend && npm install && npm run dev

# Terminal 2 — Frontend
cd frontend && npm install && npm run dev
```

---

## Notas Adicionales

- El archivo `vite.config.js` incluye un **proxy** que redirige todas las peticiones a `/api/*` hacia `http://localhost:3000`, evitando errores de CORS durante el desarrollo.
- `LibroForm` determina automáticamente si debe hacer un **POST** (alta) o un **PUT** (edición) según si la prop `bookToEdit` tiene valor o es `null`.
- La búsqueda se ejecuta automáticamente mientras el usuario escribe gracias al `useEffect` con dependencia `[searchTerm]`.
- La base de datos SQLite (`database.sqlite`) se genera automáticamente en la carpeta `backend/` y está excluida del repositorio via `.gitignore`.