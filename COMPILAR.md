# 🚀 GUÍA RÁPIDA DE COMPILACIÓN

## Opción 1: Android Studio (MÁS FÁCIL)

### Paso 1: Instalar Android Studio
Descarga desde: https://developer.android.com/studio

### Paso 2: Abrir el proyecto
1. Abre Android Studio
2. File → Open
3. Selecciona la carpeta `My-game-main`
4. Espera a que Gradle sincronice (2-5 minutos)

### Paso 3: Conectar tu teléfono
1. En tu Android: Ajustes → Acerca del teléfono
2. Toca 7 veces "Número de compilación"
3. Vuelve a Ajustes → Opciones de desarrollador
4. Activa "Depuración USB"
5. Conecta el teléfono por USB a la PC

### Paso 4: Compilar e instalar
1. Click en el botón verde ▶ "Run 'app'"
2. Selecciona tu dispositivo
3. ¡Listo! La app se instalará automáticamente

---

## Opción 2: Línea de Comandos (RÁPIDO)

### Requisitos:
- JDK 17 instalado
- Android SDK instalado
- Variable `ANDROID_HOME` configurada

### Comandos:

**En Linux/Mac:**
```bash
cd My-game-main
chmod +x gradlew
./gradlew assembleDebug
```

**En Windows:**
```cmd
cd My-game-main
gradlew.bat assembleDebug
```

### Resultado:
El APK estará en: `app/build/outputs/apk/debug/app-debug.apk`

### Instalar en el teléfono:
```bash
adb install app/build/outputs/apk/debug/app-debug.apk
```

---

## Opción 3: GitHub Actions (SIN INSTALAR NADA)

### Paso 1: Subir a GitHub
1. Crea cuenta en https://github.com
2. Crea un repositorio nuevo
3. Sube la carpeta `My-game-main`

### Paso 2: Crear workflow
Crea el archivo `.github/workflows/build.yml` con este contenido:

```yaml
name: Build APK
on: [push, workflow_dispatch]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup JDK 17
        uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '17'
      
      - name: Grant execute permission
        run: chmod +x gradlew
      
      - name: Build Debug APK
        run: ./gradlew assembleDebug
      
      - name: Upload APK
        uses: actions/upload-artifact@v3
        with:
          name: MaryGame-debug.apk
          path: app/build/outputs/apk/debug/app-debug.apk
```

### Paso 3: Ejecutar
1. Ve a la pestaña "Actions" en GitHub
2. Click en "Build APK"
3. Click en "Run workflow"
4. Espera 5-10 minutos
5. Descarga el APK generado

---

## 🐛 Solución de Problemas

### "Gradle sync failed"
**Solución:** Verifica que tienes JDK 17 instalado
```bash
java -version
# Debe mostrar: openjdk version "17.x.x"
```

### "SDK location not found"
**Solución:** Crea el archivo `local.properties` con:
```
sdk.dir=C\:\\Users\\TU_USUARIO\\AppData\\Local\\Android\\Sdk
```
(En Windows, ajusta la ruta según tu instalación)

### "Build failed: Could not find tools.jar"
**Solución:** Asegúrate de usar JDK (no JRE)

### "INSTALL_FAILED_UPDATE_INCOMPATIBLE"
**Solución:** Desinstala la versión anterior del juego primero

---

## 📱 Instalar el APK en el teléfono

### Método 1: Cable USB
1. Copia `app-debug.apk` al teléfono
2. Abre el archivo con el explorador
3. Activa "Instalar apps desconocidas" si lo pide
4. Toca "Instalar"

### Método 2: ADB
```bash
adb install app/build/outputs/apk/debug/app-debug.apk
```

### Método 3: WhatsApp/Email
1. Envíate el APK por WhatsApp o email
2. Descárgalo en el teléfono
3. Ábrelo e instala

---

## ✅ Verificar que funciona

Después de instalar, prueba:

1. ✅ Abre el juego
2. ✅ Toca el botón de opciones (⚙)
3. ✅ Ajusta el volumen
4. ✅ Juega el nivel 1
5. ✅ Salta varias veces (no debe teletransportarse)
6. ✅ Recoge monedas (debe sonar)
7. ✅ Completa el nivel (debe avanzar automáticamente al nivel 2)

---

## 🎮 ¡Listo para jugar!

Si todo funciona correctamente, deberías ver:
- Menú principal con 5 niveles
- Botón de opciones funcionando
- Sonidos al saltar y recoger monedas
- Progresión automática entre niveles
- Sin bugs de teletransportación

**¡Disfruta el juego!** 🎉
