# Gestor de Órdenes de Trabajo Agrícola

Aplicación web para gestionar órdenes de trabajo para la aplicación de fitosanitarios en el sector agrícola.

## Requisitos Previos

- **Node.js** (versión 18 o superior) - [Descargar aquí](https://nodejs.org/)
- **npm** (viene incluido con Node.js)

## Instalación

1. Abre una terminal en la carpeta del proyecto
2. Instala las dependencias:

```bash
npm install
```

## Ejecutar la Aplicación

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación se abrirá automáticamente en tu navegador en `http://localhost:3000`

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo con hot-reload
- `npm run build` - Compila la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción

## Configuración de Firebase

La aplicación está configurada para usar Firebase Firestore. Asegúrate de que:

1. Las reglas de Firestore permitan lectura/escritura (para desarrollo)
2. Las credenciales en `firebaseConfig.ts` sean correctas
3. Tengas conexión a internet

## Estructura del Proyecto

```
├── components/          # Componentes React
├── services/           # Servicios de Firebase
├── types.ts           # Definiciones TypeScript
├── firebaseConfig.ts  # Configuración Firebase
└── index.html         # Punto de entrada HTML
```

## Notas

- La aplicación usa **Vite** como herramienta de desarrollo
- Los datos se almacenan en **Firebase Firestore**
- La interfaz usa **Tailwind CSS** para estilos
- Los mapas usan **Leaflet** para visualización geográfica

## Solución de Problemas

Si encuentras errores:

1. Verifica que Node.js esté instalado: `node --version`
2. Elimina `node_modules` y reinstala: `rm -rf node_modules && npm install`
3. Verifica la conexión a Firebase y las reglas de seguridad
