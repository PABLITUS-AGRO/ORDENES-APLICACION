# Instrucciones para Ejecutar la Aplicación

## Paso 1: Instalar Node.js

Si no tienes Node.js instalado:

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala Node.js siguiendo el asistente
4. Reinicia tu terminal/consola

## Paso 2: Verificar Instalación

Abre PowerShell o CMD y ejecuta:

```powershell
node --version
npm --version
```

Deberías ver números de versión. Si no, Node.js no está instalado correctamente.

## Paso 3: Navegar al Proyecto

Abre PowerShell en la carpeta del proyecto. Si tienes problemas con caracteres especiales en el path, puedes:

1. Abrir PowerShell
2. Navegar manualmente usando `cd` o
3. Abrir la carpeta en el Explorador de Archivos y escribir `powershell` en la barra de direcciones

## Paso 4: Instalar Dependencias

```powershell
npm install
```

Esto puede tardar unos minutos la primera vez.

## Paso 5: Ejecutar la Aplicación

```powershell
npm run dev
```

Deberías ver algo como:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Paso 6: Abrir en el Navegador

La aplicación debería abrirse automáticamente. Si no, ve a:

**http://localhost:3000**

## Problemas Comunes

### Error: "npm no se reconoce"
- Node.js no está instalado o no está en el PATH
- Reinicia tu terminal después de instalar Node.js

### Error: "Cannot find module"
- Ejecuta `npm install` de nuevo
- Elimina la carpeta `node_modules` y vuelve a instalar

### Error de Firebase
- Verifica tu conexión a internet
- Revisa las reglas de Firestore en la consola de Firebase

### Puerto 3000 ocupado
- Cierra otras aplicaciones que usen el puerto 3000
- O cambia el puerto en `vite.config.ts`

## ¿Necesitas Ayuda?

Si tienes problemas, verifica:
1. ✅ Node.js está instalado (`node --version`)
2. ✅ Estás en la carpeta correcta del proyecto
3. ✅ Las dependencias están instaladas (`npm install`)
4. ✅ Tienes conexión a internet (para Firebase)
