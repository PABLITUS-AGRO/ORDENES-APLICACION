@echo off
chcp 65001 >nul
echo ========================================
echo Gestor de Ordenes de Trabajo Agricola
echo ========================================
echo.

echo Verificando Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo ⚠️  ERROR: Node.js no se encuentra en el PATH
    echo.
    echo Esto puede pasar si:
    echo   1. Acabas de instalar Node.js (cierra y abre esta ventana)
    echo   2. Node.js no esta instalado (instalalo desde https://nodejs.org/)
    echo.
    echo SOLUCION RAPIDA:
    echo   1. Cierra esta ventana completamente
    echo   2. Abre una NUEVA ventana de PowerShell o CMD
    echo   3. Ejecuta este script de nuevo
    echo.
    echo Si el problema persiste, reinicia tu computadora.
    echo.
    pause
    exit /b 1
)

node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js no esta funcionando correctamente
    pause
    exit /b 1
)

echo Node.js encontrado!
echo.

echo Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias por primera vez...
    call npm install
    if errorlevel 1 (
        echo ERROR: No se pudieron instalar las dependencias
        pause
        exit /b 1
    )
)

echo.
echo Iniciando servidor de desarrollo...
echo La aplicacion se abrira en http://localhost:3000
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

call npm run dev

pause
