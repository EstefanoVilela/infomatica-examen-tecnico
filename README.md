# PROYECTO: KDS - DASHBOARD DE ÓRDENES

Pequeño dashboard de órdenes desarrollado en React + TypeScript usando Material UI.

Incluye:
- Mosaico de cards con estado de las órdenes.
- Animación suavizada durante la carga asíncrona.
- Gestión de estados de órdenes (pendiente → en proceso → listo).
- Helpers reutilizables para estados y fechas amigables.
- Proyecto construido sobre Vite.

Dependencias:
- React Router
- Material UI
- Json Server
- Axios

## Instrucciones para correr el proyecto

1. Para descargar las depencias necesarias: `npm install`

2. Para levantar el api backend: `npm run dev:api`

3. Para levantar el frontend: `npm run dev`

## Arquitectura utilizada:

El proyecto sigue un patrón componente + helpers + servicios, típico de aplicaciones React modernas con TypeScript:

```
src/
 ├─ components/       # Componentes reutilizables
 ├─ helpers/          # Funciones y constantes reutilizables
 ├─ interfaces/       # Tipos TypeScript para los modelos de datos
 ├─ pages/            # Vistas completas o “pantallas”
 └─ services/         # Configuración de axios y llamadas a APIs
```

**Flujo de datos**

1. Se solicita datos al backend usando axios.

2. Mientras los datos llegan, se muestra un Loader.

3. Los datos se pasan a los components (OrdersCard) para renderizar cada orden en una card de Material UI.

4. Cada card maneja su propio estado de la orden (pendiente → en proceso → listo) usando helpers.

5. Helpers y tipos aseguran consistencia y tipado seguro en toda la app.