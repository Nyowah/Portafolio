@echo off
chcp 65001 > nul
title Subir Portafolio a GitHub Pages
color 0B

echo ========================================================
echo   PUBLICADOR AUTOMATICO DE PORTAFOLIO EN GITHUB PAGES
echo ========================================================
echo.
echo Paso 1: Entra a https://github.com/new
echo Paso 2: Ponle un nombre (ejemplo: portafolio) y marcalo como "Public".
echo Paso 3: Haz clic en "Create repository".
echo.
echo ========================================================
echo Copia el enlace HTTPS de tu nuevo repositorio de GitHub
echo (Ejemplo: https://github.com/tu-usuario/portafolio.git)
echo ========================================================
echo.
set /p REPO_URL="Pega aqui el enlace de tu repositorio de GitHub: "

if "%REPO_URL%"=="" (
    echo.
    echo No ingresaste ningun enlace. Intentalo de nuevo.
    pause
    exit /b
)

echo.
echo Conectando con GitHub y subiendo archivos...
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main
git push -u origin main --force

if %ERRORLEVEL% equ 0 (
    echo.
    echo ========================================================
    echo   ¡ARCHIVOS SUBIDOS CON EXITO A GITHUB!
    echo ========================================================
    echo.
    echo Ahora solo activa GitHub Pages:
    echo 1. Ve a la pestaña 'Settings' en tu repositorio de GitHub.
    echo 2. En el menú de la izquierda haz clic en 'Pages'.
    echo 3. En 'Branch', selecciona 'main' y la carpeta '/ (root)', luego clic en 'Save'.
    echo.
    echo En 1 minuto tu pagina estara disponible para todos en:
    echo https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/
    echo.
) else (
    echo.
    echo ========================================================
    echo Hubo un problema al subir. Asegurate de haber iniciado
    echo sesion en GitHub o de que el enlace sea correcto.
    echo ========================================================
)

echo.
pause
