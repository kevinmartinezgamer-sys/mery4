# 🚀 CÓMO SUBIR A GITHUB - GUÍA SIMPLE

## 📋 PASO 1: ARCHIVOS QUE DEBES SUBIR

### ✅ SUBE ESTOS:
```
My-game-main/
├── .github/workflows/build.yml    ← MUY IMPORTANTE
├── app/                           ← TODA la carpeta
├── gradle/wrapper/                ← TODA la carpeta
├── build.gradle
├── settings.gradle
├── .gitignore
└── README.md
```

### ❌ NO SUBAS ESTOS (ya están en .gitignore):
- `gradlew`
- `gradlew.bat`
- `gradle-wrapper.jar`
- Carpetas `build/`
- Archivos `.apk`
- Archivos `.zip`

---

## 🌐 PASO 2: SUBIR A GITHUB

### OPCIÓN A: GitHub Web (MÁS FÁCIL)

1. **Ve a GitHub.com** e inicia sesión

2. **Crea un repositorio nuevo:**
   - Click en "+" → "New repository"
   - Nombre: `mary-game`
   - Público o Privado (tú eliges)
   - NO marques ninguna casilla
   - Click "Create repository"

3. **Sube los archivos:**
   - Click en "uploading an existing file"
   - Arrastra TODA la carpeta `My-game-main`
   - Espera a que suban (puede tardar 2-5 minutos)
   - Escribe: "Primera versión"
   - Click "Commit changes"

4. **Verifica que `.github/workflows/build.yml` esté subido:**
   - En tu repositorio, busca la carpeta `.github`
   - Debe tener `workflows/build.yml`
   - Si no está, súbelo manualmente

---

## ⚙️ PASO 3: ACTIVAR GITHUB ACTIONS

1. **Ve a la pestaña "Actions"** en tu repositorio

2. **Deberías ver:**
   ```
   Build APK
   ```

3. **Si NO aparece:**
   - Verifica que el archivo `.github/workflows/build.yml` esté en el repositorio
   - Debe estar en la ruta exacta: `.github/workflows/build.yml`
   - Haz un commit vacío para forzar la detección

4. **Para ejecutar manualmente:**
   - Click en "Build APK" (lado izquierdo)
   - Click en "Run workflow" (lado derecho)
   - Selecciona "main" o "master"
   - Click en el botón verde "Run workflow"

---

## 🔍 VERIFICAR QUE TODO ESTÉ BIEN

### Checklist antes de ejecutar:

- [ ] El archivo `.github/workflows/build.yml` está en el repositorio
- [ ] La carpeta `app/` completa está subida
- [ ] Los archivos `build.gradle` y `settings.gradle` están subidos
- [ ] La carpeta `gradle/wrapper/` está subida
- [ ] Puedes ver la pestaña "Actions" en GitHub

---

## 🎯 EJECUTAR LA COMPILACIÓN

1. **Ve a Actions**
2. **Click en "Build APK"**
3. **Click en "Run workflow"**
4. **Espera 5-10 minutos** (verás un círculo amarillo 🟡)
5. **Cuando termine** (marca verde ✅):
   - Click en el workflow completado
   - Baja a "Artifacts"
   - Click en "app-debug" para descargar
6. **Descomprime el ZIP**
7. **Instala el APK en tu Android**

---

## 🐛 SI NO APARECE "RUN WORKFLOW"

### Problema: No veo el botón "Run workflow"

**Solución:**

1. Verifica que el archivo `build.yml` tenga esta línea:
   ```yaml
   on:
     workflow_dispatch:
   ```

2. Si no está, edita el archivo en GitHub:
   - Ve a `.github/workflows/build.yml`
   - Click en el ícono del lápiz (editar)
   - Asegúrate de que tenga:
   ```yaml
   name: Build APK

   on:
     push:
       branches: [ main, master ]
     workflow_dispatch:    ← ESTA LÍNEA ES CLAVE
   ```
   - Click "Commit changes"

3. Refresca la página de Actions

---

## 🐛 SI EL WORKFLOW FALLA

### Error común: "gradlew: Permission denied"

**Ya está solucionado** en el workflow con:
```yaml
- name: Make gradlew executable
  run: chmod +x gradlew || true
```

### Error común: "Could not find gradle-wrapper.jar"

**Ya está solucionado** en el workflow con:
```yaml
- name: Generate Gradle Wrapper
  run: gradle wrapper --gradle-version 8.7
```

---

## ✅ RESUMEN RÁPIDO

```
1. Sube TODA la carpeta My-game-main a GitHub
2. Verifica que .github/workflows/build.yml esté ahí
3. Ve a Actions
4. Click en "Build APK"
5. Click en "Run workflow"
6. Espera 5-10 minutos
7. Descarga el APK
8. ¡Instala y juega!
```

---

## 📞 SI ALGO NO FUNCIONA

1. **Verifica la estructura:**
   ```
   tu-repositorio/
   └── .github/
       └── workflows/
           └── build.yml  ← Debe estar aquí
   ```

2. **Verifica el contenido de build.yml:**
   - Debe tener `workflow_dispatch:` en la sección `on:`

3. **Haz un commit vacío:**
   ```
   Edita cualquier archivo (ej: README.md)
   Guarda los cambios
   Esto forzará a GitHub a detectar el workflow
   ```

---

## 🎉 ¡LISTO!

Siguiendo estos pasos, deberías ver el botón "Run workflow" y poder compilar tu juego.

**¡Buena suerte!** 🚀
