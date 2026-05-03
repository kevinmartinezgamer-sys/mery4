# MARY — El Camino a Casa
## Juego pixel-art para Android - VERSIÓN MEJORADA

Un juego narrativo de plataformas en 5 niveles, inspirado en una historia de guerra y reencuentro.

---

## ✨ NUEVAS CARACTERÍSTICAS

### 🎮 Mejoras de Jugabilidad
- **Bug de teletransportación CORREGIDO**: El personaje ya no se teletransporta al saltar
- **Sistema de progresión automática**: Al completar un nivel, avanza automáticamente al siguiente
- **Mejores físicas**: Colisiones más precisas y movimiento más fluido
- **Controles mejorados**: Respuesta táctil más precisa

### 🔊 Sistema de Sonido Completo
- Sonido de salto
- Sonido al recoger monedas
- Sonido de muerte
- Melodía de victoria
- Sonidos de pasos
- Sonido de deslizamiento
- Música ambiente suave
- **Control de volumen** ajustable desde el menú de opciones

### 🎨 Mejoras Visuales
- Mejor ambiente en todos los niveles
- Partículas mejoradas
- Animaciones más fluidas
- Indicadores visuales de progreso

### ⚙️ Menú de Opciones
- **Control de volumen** con slider
- **Visualización de progreso**: Niveles completados y monedas totales
- **Mapa de controles**: Referencia rápida de teclas
- Accesible desde el menú principal

### 💾 Sistema de Guardado
- Progreso automático guardado en localStorage
- Monedas acumuladas entre sesiones
- Niveles desbloqueados persistentes

### 🎭 Nivel 5 - Final Mejorado
- **Animación de llanto** de Mary al leer la carta (PRÓXIMAMENTE)
- Más sonidos emocionales
- Secuencia cinematográfica mejorada
- Tres finales narrativos

---

## 📦 CONTENIDO DEL PROYECTO

```
MaryGame/
├── app/
│   ├── build.gradle
│   ├── proguard-rules.pro
│   └── src/main/
│       ├── AndroidManifest.xml
│       ├── java/com/marygame/app/
│       │   └── MainActivity.java
│       ├── res/
│       │   ├── layout/activity_main.xml
│       │   ├── values/{strings,colors,styles}.xml
│       │   └── mipmap-*/
│       └── assets/
│           ├── index.html                    ← MENÚ con opciones
│           ├── sounds.js                     ← Sistema de audio
│           ├── game-common.js                ← Funciones compartidas
│           └── levels/
│               ├── nivel1.html               ← El Barrio (MEJORADO)
│               ├── nivel2.html               ← El Bosque
│               ├── nivel3.html               ← Vieja Fábrica
│               ├── nivel4.html               ← Ciudad Bajo Lluvia
│               └── nivel5.html               ← La Estación (FINAL MEJORADO)
├── build.gradle
├── settings.gradle
└── gradle/wrapper/gradle-wrapper.properties
```

---

## 🛠️ CÓMO COMPILAR

### OPCIÓN 1: ANDROID STUDIO (Recomendado)

#### Requisitos
- **Android Studio** (Hedgehog 2023.1.1 o más nuevo)
- Android SDK con API 34
- JDK 17 (incluido con Android Studio)

#### Pasos

1. **Abre Android Studio**
   - File → Open → Selecciona la carpeta `My-game-main`

2. **Sincroniza Gradle**
   - Espera a que Gradle sincronice (1-5 minutos)
   - Si hay errores, ve a File → Sync Project with Gradle Files

3. **Conecta tu dispositivo Android**
   - Activa "Depuración USB" en tu teléfono:
     - Ajustes → Acerca del teléfono → Toca 7 veces "Número de compilación"
     - Vuelve a Ajustes → Opciones de desarrollador → Activa "Depuración USB"
   - Conecta el teléfono por USB

4. **Compila e instala**
   - Click en el botón verde ▶ **Run 'app'**
   - La app se instalará automáticamente

---

### OPCIÓN 2: LÍNEA DE COMANDOS (Gradle)

#### Requisitos
- JDK 17
- Android SDK instalado
- Variable de entorno `ANDROID_HOME` configurada

#### Pasos

```bash
# 1. Navega a la carpeta del proyecto
cd My-game-main

# 2. Da permisos de ejecución a gradlew (Linux/Mac)
chmod +x gradlew

# 3. Compila el APK de debug
./gradlew assembleDebug

# En Windows usa:
gradlew.bat assembleDebug

# 4. El APK estará en:
# app/build/outputs/apk/debug/app-debug.apk
```

---

### OPCIÓN 3: GITHUB ACTIONS (Sin instalar nada)

1. Crea una cuenta en https://github.com
2. Crea un repositorio nuevo
3. Sube el contenido de `My-game-main`
4. Crea el archivo `.github/workflows/build.yml`:

```yaml
name: Build APK
on: [push, workflow_dispatch]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '17'
      - name: Build APK
        run: |
          chmod +x gradlew
          ./gradlew assembleDebug
      - uses: actions/upload-artifact@v3
        with:
          name: MaryGame-debug.apk
          path: app/build/outputs/apk/debug/app-debug.apk
```

5. Ve a la pestaña **Actions** → Ejecuta el workflow
6. Descarga el APK generado

---

## 📱 INSTALAR EL APK

1. Transfiere `app-debug.apk` a tu teléfono
2. Abre el archivo en el explorador
3. Activa "Permitir orígenes desconocidos" si lo pide
4. Toca **Instalar**

---

## 🎮 CÓMO JUGAR

### Controles Táctiles
- **◀ ▶** — Moverse izquierda/derecha
- **▼** — Agacharse / Deslizarse
- **▲** — Saltar / Avanzar diálogo

### Controles de Teclado (para pruebas en emulador)
- **← → o A D** — Moverse
- **↓ o S** — Agacharse
- **↑ o W o ESPACIO** — Saltar

### Niveles
| # | Nombre | Mecánica |
|---|--------|----------|
| 1 | El Barrio | Saltos sobre cajas y huecos |
| 2 | El Bosque | Lianas, plataformas móviles |
| 3 | Vieja Fábrica | Cintas transportadoras, robots |
| 4 | Ciudad bajo Lluvia | Suelo resbaladizo, vehículos |
| 5 | La Estación | Final narrativo con 3 desenlaces |

---

## 🐛 PROBLEMAS RESUELTOS

✅ **Teletransportación al saltar** - CORREGIDO
✅ **Colisiones imprecisas** - MEJORADO
✅ **Sin sonidos** - AGREGADO sistema completo
✅ **Sin progresión entre niveles** - AGREGADO
✅ **Sin opciones** - AGREGADO menú completo
✅ **Ambiente básico** - MEJORADO con partículas y efectos

---

## 🔧 SOLUCIÓN DE PROBLEMAS

**"Gradle sync failed"**
→ Verifica Java 17 y Android SDK 34

**"No se escucha el audio"**
→ Toca la pantalla para inicializar el audio (requerido por navegadores)

**"El juego no avanza al siguiente nivel"**
→ Verifica que los archivos `sounds.js` y `game-common.js` estén en `assets/`

**"Pantalla en blanco"**
→ Revisa la consola del navegador (F12) para ver errores

---

## ✦ SOBRE EL JUEGO

Mary recorre 5 escenarios buscando llegar a la estación, donde la espera la última carta de su padre, escrita desde la guerra antes de su muerte.

**Hecho con ❤ usando HTML5 Canvas y WebView de Android.**

Sin internet, sin tracking, sin anuncios.

---

## 📝 CHANGELOG

### Versión 2.0 (Mejorada)
- ✨ Bug de teletransportación corregido
- 🔊 Sistema de sonido completo
- ⚙️ Menú de opciones con controles
- 💾 Sistema de guardado de progreso
- 🎮 Progresión automática entre niveles
- 🎨 Mejoras visuales y de ambiente
- 🎭 Nivel 5 con mejor narrativa

### Versión 1.0 (Original)
- Juego base con 5 niveles
- Historia narrativa
- Controles táctiles básicos
