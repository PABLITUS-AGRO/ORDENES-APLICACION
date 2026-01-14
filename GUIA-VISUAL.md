# 🚀 GUÍA VISUAL: Cómo Ejecutar Tu Aplicación

## ¿Qué es cada cosa?

### 📝 **Cursor** (lo que estás usando ahora)
- Es un **editor de código** (como Word pero para programar)
- Te permite **ver y editar** tus archivos
- **NO ejecuta** aplicaciones directamente

### 🟢 **Node.js** (lo que acabas de instalar)
- Es un **programa** que permite ejecutar aplicaciones JavaScript/TypeScript
- Es como el "motor" que hace funcionar tu aplicación
- Una vez instalado, puedes usarlo desde la **Terminal**

### 💻 **Terminal/PowerShell** (lo que necesitas usar)
- Es una **ventana negra** donde escribes comandos
- Es como escribir instrucciones para que la computadora haga cosas
- Es donde ejecutarás tu aplicación

---

## 🎯 PASOS PARA EJECUTAR TU APP

### PASO 1: Abrir la Terminal en Cursor

**Opción A - Desde Cursor:**
1. En Cursor, mira la parte de arriba
2. Busca el menú **"Terminal"** o **"Terminal"**
3. Haz clic en **"Nueva Terminal"** o presiona `` Ctrl + ` `` (Ctrl + acento grave)

**Opción B - Desde Windows:**
1. Presiona `Windows + X`
2. Selecciona **"Windows PowerShell"** o **"Terminal"**

---

### PASO 2: Verificar que Node.js Funciona

En la terminal que acabas de abrir, escribe esto y presiona Enter:

```
node --version
```

**✅ Si funciona:** Verás algo como `v20.11.0`

**❌ Si NO funciona:** Verás un error. En ese caso:
- Cierra la terminal completamente
- Abre una NUEVA terminal
- Vuelve a intentar

---

### PASO 3: Ir a la Carpeta de Tu Proyecto

En la terminal, escribe esto (copia y pega):

```powershell
cd "C:\Users\Usuario\Google Drive\AGRO\MI APP AGRICOLA\gestor-COLABORATIVO de-órdenes-de-trabajo-agrícola V1.22"
```

Presiona Enter. Deberías ver que el prompt cambia y muestra la ruta de tu proyecto.

---

### PASO 4: Instalar las Dependencias (Solo la Primera Vez)

Escribe esto y presiona Enter:

```
npm install
```

**Esto puede tardar 2-5 minutos la primera vez.** 
Verás muchas líneas pasando. Es normal. Espera a que termine.

---

### PASO 5: Ejecutar la Aplicación

Escribe esto y presiona Enter:

```
npm run dev
```

**¡Listo!** Verás algo como:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

Tu aplicación se abrirá automáticamente en el navegador en **http://localhost:3000**

---

## 🎬 RESUMEN VISUAL

```
1. Abrir Terminal (Ctrl + ` en Cursor)
   ↓
2. Verificar Node.js: node --version
   ↓
3. Ir a tu carpeta: cd "ruta..."
   ↓
4. Instalar: npm install (solo primera vez)
   ↓
5. Ejecutar: npm run dev
   ↓
6. ¡Abrir navegador en http://localhost:3000!
```

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Tengo que hacer esto cada vez?**
R: No. Solo `npm install` es la primera vez. Después solo necesitas `npm run dev`.

**P: ¿Qué hago si veo errores?**
R: Copia el mensaje de error completo y pégamelo. Te ayudo a solucionarlo.

**P: ¿Puedo cerrar la terminal mientras la app corre?**
R: No. La terminal debe quedarse abierta. Si la cierras, la app se detiene.

**P: ¿Cómo detengo la aplicación?**
R: En la terminal, presiona `Ctrl + C`

---

## 🆘 SI ALGO NO FUNCIONA

1. **Cierra completamente la terminal**
2. **Abre una nueva terminal**
3. **Vuelve a intentar desde el Paso 2**

Si sigue sin funcionar, dime exactamente qué mensaje de error ves y te ayudo.
