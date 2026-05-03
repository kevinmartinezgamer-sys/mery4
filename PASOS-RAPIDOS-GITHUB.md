# ⚡ PASOS RÁPIDOS: COMPILAR EN GITHUB

## 🎯 OBJETIVO
Compilar el juego Mary en GitHub sin instalar nada en tu PC.

---

## ✅ CHECKLIST RÁPIDO

### ANTES DE EMPEZAR:
- [ ] Tienes cuenta en GitHub (si no, créala en https://github.com)
- [ ] Tienes la carpeta `My-game-main` lista
- [ ] Tienes conexión a internet

---

## 📝 PASOS (5 MINUTOS)

### 1️⃣ CREAR REPOSITORIO EN GITHUB

```
1. Abre https://github.com
2. Click en tu foto (arriba derecha) → "Your repositories"
3. Click en el botón verde "New"
4. Nombre: mary-game
5. Descripción: Juego Mary - El Camino a Casa
6. Público o Privado (tú eliges)
7. NO marques ninguna casilla
8. Click "Create repository"
```

**✅ Listo! Ahora tienes un repositorio vacío**

---

### 2️⃣ SUBIR TU CÓDIGO

#### OPCIÓN A: GitHub Desktop (Recomendado - MÁS FÁCIL)

```
1. Descarga GitHub Desktop: https://desktop.github.com
2. Instala y abre GitHub Desktop
3. File → Options → Sign in (inicia sesión)
4. File → Add local repository
5. Selecciona la carpeta "My-game-main"
6. Si dice "not a Git repository", click "create a repository"
7. Click "Publish repository" (arriba)
8. Verifica el nombre y click "Publish"
```

**✅ Tu código ya está en GitHub!**

#### OPCIÓN B: Subir archivos manualmente (Más lento pero funciona)

```
1. Ve a tu repositorio en GitHub
2. Click en "uploading an existing file"
3. Arrastra TODA la carpeta "My-game-main"
4. Espera a que suban todos los archivos (puede tardar)
5. Escribe: "Primera versión"
6. Click "Commit changes"
```

**✅ Tu código ya está en GitHub!**

---

### 3️⃣ COMPILAR CON GITHUB ACTIONS

```
1. En tu repositorio, click en la pestaña "Actions"
2. Verás "Build Mary Game APK"
3. Click en "Build Mary Game APK" (lado izquierdo)
4. Click en el botón "Run workflow" (lado derecho)
5. Click en el botón verde "Run workflow"
6. Espera 5-10 minutos (verás un círculo amarillo 🟡)
7. Cuando termine, verás una marca verde ✅
```

**✅ Tu APK está compilado!**

---

### 4️⃣ DESCARGAR EL APK

```
1. Click en el workflow que terminó (marca verde ✅)
2. Baja hasta "Artifacts"
3. Click en "mary-game-debug" para descargar
4. Se descarga un archivo .zip
5. Descomprime el .zip
6. Dentro está "app-debug.apk"
```

**✅ Ya tienes tu APK!**

---

### 5️⃣ INSTALAR EN TU TELÉFONO

```
1. Envía el APK a tu teléfono:
   - Por WhatsApp (envíatelo a ti mismo)
   - Por cable USB
   - Por Google Drive
   
2. En tu teléfono:
   - Abre el archivo APK
   - Si pide permiso, activa "Instalar apps desconocidas"
   - Toca "Instalar"
   - ¡Listo! 🎉
```

**✅ ¡A JUGAR!**

---

## 🔄 PARA ACTUALIZAR EL JUEGO

Cuando hagas cambios al código:

### Con GitHub Desktop:
```
1. Abre GitHub Desktop
2. Verás los archivos modificados
3. Escribe qué cambiaste (ej: "Agregué sonidos")
4. Click "Commit to main"
5. Click "Push origin"
```

### Manualmente:
```
1. Ve a tu repositorio en GitHub
2. Click en el archivo que quieres cambiar
3. Click en el ícono del lápiz (editar)
4. Haz los cambios
5. Click "Commit changes"
```

**El juego se compilará automáticamente** cada vez que subas cambios.

---

## 🎯 RESUMEN VISUAL

```
TU PC                    GITHUB                    TU TELÉFONO
┌─────────┐             ┌─────────┐               ┌─────────┐
│         │   SUBIR     │         │   DESCARGAR   │         │
│ Código  │ ─────────>  │ Actions │ ─────────>    │   APK   │
│         │             │ Compila │               │         │
└─────────┘             └─────────┘               └─────────┘
                             │
                             │ 5-10 min
                             ▼
                        ┌─────────┐
                        │   APK   │
                        │  Listo  │
                        └─────────┘
```

---

## ⏱️ TIEMPOS ESTIMADOS

| Paso | Tiempo |
|------|--------|
| Crear cuenta GitHub | 2 min |
| Crear repositorio | 1 min |
| Subir código | 2-5 min |
| Compilar (automático) | 5-10 min |
| Descargar APK | 1 min |
| Instalar en teléfono | 1 min |
| **TOTAL** | **12-20 min** |

---

## 🆘 PROBLEMAS COMUNES

### ❌ "No veo la pestaña Actions"
**Solución:** Verifica que el archivo `.github/workflows/build.yml` esté subido

### ❌ "El workflow falló (X roja)"
**Solución:** 
1. Click en el workflow fallido
2. Click en "build"
3. Lee el error en rojo
4. Busca el error en Google

### ❌ "No puedo descargar el APK"
**Solución:** Debes estar logueado en GitHub para descargar artifacts

### ❌ "El APK no se instala en mi teléfono"
**Solución:** 
1. Ajustes → Seguridad
2. Activa "Orígenes desconocidos" o "Instalar apps desconocidas"

---

## 📞 AYUDA ADICIONAL

Si tienes problemas, consulta:
- 📘 [GUIA-GITHUB.md](GUIA-GITHUB.md) - Guía detallada
- 🚀 [COMPILAR.md](COMPILAR.md) - Otras opciones de compilación
- 🌐 https://docs.github.com/actions - Documentación oficial

---

## ✅ VERIFICACIÓN FINAL

Después de instalar, verifica que funcione:

- [ ] El juego abre correctamente
- [ ] Se ve el menú con 5 niveles
- [ ] El botón de opciones (⚙) funciona
- [ ] Puedes ajustar el volumen
- [ ] El nivel 1 se juega sin problemas
- [ ] Se escuchan los sonidos (salto, monedas)
- [ ] Al completar el nivel 1, avanza al nivel 2

**Si todo funciona: ¡FELICIDADES! 🎉**

---

## 🎮 ¡DISFRUTA TU JUEGO!

Ahora puedes:
- ✅ Jugar en tu teléfono
- ✅ Compartir el APK con amigos
- ✅ Hacer cambios y recompilar fácilmente
- ✅ Tener un historial de versiones

**¡Que lo disfrutes!** 🎮✨
