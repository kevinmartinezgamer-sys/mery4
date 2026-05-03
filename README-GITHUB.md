# 🎮 Mary - El Camino a Casa

<div align="center">

![Estado de Compilación](https://img.shields.io/github/actions/workflow/status/TU_USUARIO/mary-game/build.yml?branch=main&label=Build&style=for-the-badge)
![Versión](https://img.shields.io/badge/version-2.0-blue?style=for-the-badge)
![Plataforma](https://img.shields.io/badge/platform-Android-green?style=for-the-badge)
![Licencia](https://img.shields.io/badge/license-MIT-orange?style=for-the-badge)

**Un juego narrativo de plataformas pixel-art inspirado en una historia de guerra y reencuentro**

[📥 Descargar APK](#descargar) • [🎮 Características](#características) • [🛠️ Compilar](#compilar) • [📖 Documentación](#documentación)

</div>

---

## 📖 Historia

Mary recorre 5 escenarios de su vida buscando llegar a la estación de tren, donde la espera la última carta de su padre, escrita desde la guerra antes de su muerte.

Es un juego corto, diseñado para ser jugado de una sentada. La historia importa más que los puntos.

---

## ✨ Características

### 🎮 Jugabilidad
- ✅ **5 niveles únicos** con mecánicas diferentes
- ✅ **Controles táctiles optimizados** para móviles
- ✅ **Física mejorada** sin bugs de teletransportación
- ✅ **Progresión automática** entre niveles
- ✅ **Sistema de guardado** de progreso

### 🔊 Audio
- 🎵 **8 tipos de sonidos** (salto, monedas, victoria, etc.)
- 🎶 **Música ambiente** suave y atmosférica
- 🔊 **Control de volumen** ajustable
- 🎧 **Audio procedural** (sin archivos externos)

### 🎨 Visual
- 🖼️ **Arte pixel-art** hecho a mano
- ✨ **Efectos de partículas** mejorados
- 🌈 **Paleta de colores** única por nivel
- 📱 **Diseño responsive** para diferentes pantallas

### ⚙️ Opciones
- 🎛️ **Menú de configuración** completo
- 💾 **Progreso guardado** automáticamente
- 🎮 **Controles personalizables** (teclado + táctil)
- 📊 **Estadísticas** de progreso

---

## 🎯 Niveles

| # | Nombre | Ambiente | Mecánica Principal |
|---|--------|----------|-------------------|
| 1️⃣ | **El Barrio** | Día soleado | Saltos sobre cajas y huecos |
| 2️⃣ | **El Bosque** | Naturaleza verde | Lianas y plataformas móviles |
| 3️⃣ | **Vieja Fábrica** | Industrial | Cintas transportadoras y robots |
| 4️⃣ | **Ciudad Bajo Lluvia** | Urbano nocturno | Suelo resbaladizo y vehículos |
| 5️⃣ | **La Estación** | Melancólico | Final narrativo con 3 desenlaces |

---

## 📥 Descargar

### Opción 1: APK Pre-compilado

1. Ve a [**Releases**](../../releases)
2. Descarga el archivo `mary-game-v2.0.apk`
3. Instala en tu dispositivo Android

### Opción 2: Compilar desde GitHub Actions

1. Ve a [**Actions**](../../actions)
2. Click en el último workflow exitoso ✅
3. Descarga el artifact `mary-game-debug`
4. Descomprime y instala el APK

---

## 🛠️ Compilar

### Requisitos
- Android 5.0 (API 21) o superior
- 50 MB de espacio libre

### Compilación Automática (GitHub Actions)

Este proyecto usa GitHub Actions para compilar automáticamente:

1. **Fork** este repositorio
2. Ve a la pestaña **Actions**
3. Click en **"Run workflow"**
4. Espera 5-10 minutos
5. Descarga el APK generado

### Compilación Local

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/mary-game.git
cd mary-game

# Compilar con Gradle
./gradlew assembleDebug

# El APK estará en:
# app/build/outputs/apk/debug/app-debug.apk
```

Ver [**COMPILAR.md**](COMPILAR.md) para instrucciones detalladas.

---

## 🎮 Controles

### Pantalla Táctil
- **◀ ▶** - Moverse izquierda/derecha
- **▼** - Agacharse / Deslizarse
- **▲** - Saltar / Avanzar diálogo

### Teclado (para pruebas)
- **← → o A D** - Moverse
- **↓ o S** - Agacharse
- **↑ o W o ESPACIO** - Saltar

---

## 📖 Documentación

- 📘 [**README.md**](README.md) - Documentación completa
- 🚀 [**COMPILAR.md**](COMPILAR.md) - Guía de compilación
- 🐙 [**GUIA-GITHUB.md**](GUIA-GITHUB.md) - Guía de GitHub Actions
- ✨ [**MEJORAS-REALIZADAS.md**](MEJORAS-REALIZADAS.md) - Changelog detallado

---

## 🏗️ Estructura del Proyecto

```
My-game-main/
├── .github/
│   └── workflows/
│       └── build.yml          # GitHub Actions workflow
├── app/
│   ├── src/main/
│   │   ├── assets/
│   │   │   ├── sounds.js      # Sistema de audio
│   │   │   ├── game-common.js # Funciones compartidas
│   │   │   ├── index.html     # Menú principal
│   │   │   └── levels/        # 5 niveles del juego
│   │   ├── java/              # Código Android (WebView)
│   │   └── res/               # Recursos Android
│   └── build.gradle           # Configuración del módulo
├── build.gradle               # Configuración del proyecto
└── README.md                  # Este archivo
```

---

## 🔧 Tecnologías

- **Android SDK 34** (API Level 34)
- **Java 17**
- **Gradle 8.5**
- **HTML5 Canvas** para el juego
- **Web Audio API** para sonidos
- **WebView** para integración Android

---

## 🐛 Bugs Conocidos

✅ ~~Teletransportación al saltar~~ - **CORREGIDO**
✅ ~~Sin sonidos~~ - **AGREGADO**
✅ ~~Sin progresión entre niveles~~ - **IMPLEMENTADO**

No hay bugs conocidos actualmente. Si encuentras alguno, [abre un issue](../../issues).

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Si quieres mejorar el juego:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -m 'Agregué X'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

## 📜 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](LICENSE) para más detalles.

---

## 👤 Autor

Creado con ❤️ para contar una historia que importa.

---

## 🌟 Agradecimientos

- Inspirado en historias reales de guerra y reencuentro
- Hecho con HTML5 Canvas y mucho café ☕
- Sin internet, sin tracking, sin anuncios

---

## 📊 Estadísticas

![Tamaño del APK](https://img.shields.io/badge/APK%20Size-~2MB-brightgreen)
![Niveles](https://img.shields.io/badge/Levels-5-blue)
![Duración](https://img.shields.io/badge/Duration-15--20%20min-orange)

---

<div align="center">

**¿Te gustó el juego? Dale una ⭐ al repositorio!**

[⬆ Volver arriba](#-mary---el-camino-a-casa)

</div>
