# 🚀 GUÍA COMPLETA: COMPILAR CON GITHUB ACTIONS

## 📋 PASOS PARA COMPILAR TU JUEGO EN GITHUB

### PASO 1: Crear cuenta en GitHub

1. Ve a https://github.com
2. Click en "Sign up"
3. Crea tu cuenta (es gratis)
4. Verifica tu email

---

### PASO 2: Crear un nuevo repositorio

1. Una vez logueado, click en el botón **"+"** (arriba a la derecha)
2. Selecciona **"New repository"**
3. Configura así:
   - **Repository name:** `mary-game` (o el nombre que quieras)
   - **Description:** "Juego Mary - El Camino a Casa"
   - **Visibility:** Public (o Private si prefieres)
   - ❌ **NO marques** "Add a README file"
   - ❌ **NO agregues** .gitignore ni license
4. Click en **"Create repository"**

---

### PASO 3: Subir tu proyecto

Tienes 2 opciones:

#### **OPCIÓN A: Usando GitHub Desktop (MÁS FÁCIL)**

1. **Descarga GitHub Desktop:**
   - Ve a https://desktop.github.com
   - Descarga e instala

2. **Configura GitHub Desktop:**
   - Abre GitHub Desktop
   - File → Options → Sign in
   - Inicia sesión con tu cuenta de GitHub

3. **Sube el proyecto:**
   - File → Add local repository
   - Click en "Choose..." y selecciona la carpeta `My-game-main`
   - Si dice "This directory does not appear to be a Git repository", click en "create a repository"
   - Desmarca "Initialize this repository with a README"
   - Click "Create Repository"

4. **Publica en GitHub:**
   - Click en "Publish repository" (arriba)
   - Verifica el nombre: `mary-game`
   - Desmarca "Keep this code private" si quieres que sea público
   - Click "Publish repository"

5. **¡Listo!** Tu código ya está en GitHub

---

#### **OPCIÓN B: Usando Git en la terminal**

1. **Instala Git:**
   - Windows: https://git-scm.com/download/win
   - Mac: `brew install git`
   - Linux: `sudo apt install git`

2. **Abre la terminal en la carpeta del proyecto:**
   ```bash
   cd ruta/a/My-game-main
   ```

3. **Configura Git (solo la primera vez):**
   ```bash
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu@email.com"
   ```

4. **Inicializa el repositorio:**
   ```bash
   git init
   git add .
   git commit -m "Primera versión del juego Mary mejorado"
   ```

5. **Conecta con GitHub:**
   ```bash
   git remote add origin https://github.com/TU_USUARIO/mary-game.git
   git branch -M main
   git push -u origin main
   ```
   
   (Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub)

6. **Ingresa tus credenciales cuando te las pida**

---

### PASO 4: Activar GitHub Actions

1. **Ve a tu repositorio en GitHub:**
   - https://github.com/TU_USUARIO/mary-game

2. **Ve a la pestaña "Actions":**
   - Debería aparecer el workflow "Build Mary Game APK"
   - Si no aparece, verifica que el archivo `.github/workflows/build.yml` esté subido

3. **Ejecuta el workflow manualmente:**
   - Click en "Build Mary Game APK" (en la lista de la izquierda)
   - Click en "Run workflow" (botón azul a la derecha)
   - Selecciona la rama "main"
   - Click en "Run workflow" (verde)

4. **Espera a que compile:**
   - Verás un círculo amarillo girando 🟡
   - Tarda aproximadamente 5-10 minutos
   - Cuando termine, verás una marca verde ✅

---

### PASO 5: Descargar el APK

1. **Click en el workflow completado:**
   - Verás una marca verde ✅
   - Click en el nombre del workflow

2. **Descarga el APK:**
   - Baja hasta la sección "Artifacts"
   - Verás dos archivos:
     - **mary-game-debug** ← Este es el que necesitas
     - mary-game-release (opcional)
   - Click en **mary-game-debug** para descargar

3. **Descomprime el archivo:**
   - Se descargará un archivo `.zip`
   - Descomprímelo
   - Dentro encontrarás `app-debug.apk`

---

### PASO 6: Instalar en tu teléfono

1. **Transfiere el APK a tu Android:**
   - Por cable USB
   - Por WhatsApp (envíatelo a ti mismo)
   - Por Google Drive
   - Por email

2. **Instala el APK:**
   - Abre el archivo en tu teléfono
   - Si te pide permiso, activa "Instalar apps desconocidas"
   - Toca "Instalar"
   - ¡Listo! 🎉

---

## 🔄 ACTUALIZAR EL JUEGO

Cuando hagas cambios al código:

### Con GitHub Desktop:
1. Abre GitHub Desktop
2. Verás los archivos modificados en la lista
3. Escribe un mensaje describiendo los cambios (ej: "Agregué sonidos al nivel 2")
4. Click en "Commit to main"
5. Click en "Push origin"
6. Ve a GitHub → Actions → El workflow se ejecutará automáticamente

### Con Git en terminal:
```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

**El APK se compilará automáticamente** cada vez que hagas push a GitHub.

---

## 📊 VERIFICAR EL ESTADO DE LA COMPILACIÓN

1. Ve a tu repositorio en GitHub
2. Verás un ícono al lado del último commit:
   - 🟡 Círculo amarillo = Compilando
   - ✅ Marca verde = Compilación exitosa
   - ❌ X roja = Error en la compilación

3. Click en el ícono para ver los detalles

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "Gradle build failed"

**Solución:**
1. Ve a Actions → Click en el workflow fallido
2. Click en "build" para ver los logs
3. Busca la línea con "ERROR" en rojo
4. Copia el error y búscalo en Google

**Errores comunes:**

- **"Could not find com.android.tools.build:gradle:8.5.2"**
  - Verifica que `build.gradle` tenga la versión correcta

- **"Execution failed for task ':app:processDebugResources'"**
  - Verifica que todos los archivos HTML estén en `assets/`

- **"No such file or directory"**
  - Verifica que todos los archivos necesarios estén subidos

### El workflow no aparece

**Solución:**
1. Verifica que el archivo esté en: `.github/workflows/build.yml`
2. Verifica que el archivo esté en la rama `main` o `master`
3. Haz un commit vacío para forzar la detección:
   ```bash
   git commit --allow-empty -m "Trigger workflow"
   git push
   ```

### No puedo descargar el APK

**Solución:**
- Los artifacts solo están disponibles si estás logueado en GitHub
- Los artifacts expiran después de 30 días
- Si el repositorio es privado, solo tú puedes descargarlos

---

## 🎯 VENTAJAS DE USAR GITHUB ACTIONS

✅ **No necesitas instalar Android Studio** (4+ GB)
✅ **No necesitas instalar Android SDK** (varios GB)
✅ **Compila en la nube** (no usa recursos de tu PC)
✅ **Compilación automática** cada vez que haces cambios
✅ **Historial de versiones** (puedes volver a versiones anteriores)
✅ **Gratis** para repositorios públicos
✅ **2000 minutos gratis al mes** para repositorios privados

---

## 📱 COMPARTIR TU JUEGO

### Opción 1: Compartir el APK directamente
- Descarga el APK de GitHub Actions
- Súbelo a Google Drive / Dropbox
- Comparte el link

### Opción 2: Compartir el repositorio
- Comparte el link de tu repositorio
- Otros pueden descargar el APK desde Actions
- Otros pueden ver y modificar el código

### Opción 3: Crear un Release
1. Ve a tu repositorio en GitHub
2. Click en "Releases" (lado derecho)
3. Click en "Create a new release"
4. Tag: `v1.0`
5. Title: "Mary Game v1.0 - Primera versión mejorada"
6. Sube el APK como archivo adjunto
7. Click en "Publish release"
8. Ahora cualquiera puede descargar el APK desde la página de releases

---

## 🎉 ¡LISTO!

Ahora puedes:
- ✅ Compilar tu juego sin instalar nada
- ✅ Actualizar el juego fácilmente
- ✅ Compartir el APK con otros
- ✅ Tener un historial de versiones
- ✅ Compilar automáticamente con cada cambio

**¡Disfruta tu juego!** 🎮✨

---

## 📞 RECURSOS ADICIONALES

- **Documentación de GitHub Actions:** https://docs.github.com/actions
- **Guía de Git:** https://git-scm.com/book/es/v2
- **GitHub Desktop:** https://desktop.github.com
- **Comunidad de GitHub:** https://github.community

---

## 🔗 LINKS ÚTILES

- Tu repositorio: `https://github.com/TU_USUARIO/mary-game`
- Actions: `https://github.com/TU_USUARIO/mary-game/actions`
- Releases: `https://github.com/TU_USUARIO/mary-game/releases`

(Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub)
