# Sistema Full Stack - Vue + Node + SWAPI

Aplicación que consume la **Star Wars API** (SWAPI) mediante un servidor intermediario y una interfaz en Vue 3.

## Requisitos

- Node.js instalado

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

Abre en el navegador: **http://localhost:3000**

## Estructura

- **Backend (Express):** `server/index.js`  
  - Proxy a SWAPI para evitar CORS  
  - Ruta `GET /api/people/:id`  
  - Manejo de errores (personaje no encontrado, timeouts, etc.)

- **Frontend (Vue 3):** `public/`  
  - Composition API  
  - Validación: solo números, botón deshabilitado si está vacío o no es número  
  - Petición con `fetch` al servidor local  
  - Estados: carga, error, éxito  
  - CSS diferenciado para cada estado  

## Pruebas sugeridas

1. **ID válido (ej. 1):** Debe mostrar la ficha del personaje.
2. **ID 999:** Debe mostrar un mensaje de error amigable, sin romper la interfaz.
3. **Campo vacío o letras:** El botón "Buscar" debe estar deshabilitado.
