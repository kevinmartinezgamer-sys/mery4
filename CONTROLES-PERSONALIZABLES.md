# 🎮 CONTROLES PERSONALIZABLES

## ✨ NUEVA FUNCIONALIDAD

Ahora los jugadores pueden **personalizar completamente** los controles táctiles del juego según sus preferencias.

---

## 🎯 CARACTERÍSTICAS

### 📏 Tamaño Ajustable

**D-Pad (Controles direccionales):**
- Rango: 40px - 70px
- Por defecto: 52px
- Ajusta el tamaño de los botones ◀ ▶ ▼

**Botón de Salto:**
- Rango: 70px - 120px
- Por defecto: 90px
- Ajusta el tamaño del botón ▲

### 📍 Posición Ajustable

**Posición D-Pad (Izquierda):**
- Rango: 0px - 50px
- Por defecto: 16px
- Mueve los controles más cerca o lejos del borde izquierdo

**Posición Salto (Derecha):**
- Rango: 0px - 50px
- Por defecto: 16px
- Mueve el botón de salto más cerca o lejos del borde derecho

### 👁️ Opacidad Ajustable

**Transparencia de Controles:**
- Rango: 30% - 100%
- Por defecto: 80%
- Controla qué tan visibles son los botones

---

## 🔧 CÓMO USAR

### 1. Abrir Configuración

1. Abre el juego
2. En el menú principal, toca el botón **⚙ (Opciones)**
3. Desplázate hasta **"CONFIGURAR CONTROLES TÁCTILES"**

### 2. Ajustar Controles

**Vista Previa en Tiempo Real:**
- Verás una vista previa de los controles
- Los cambios se aplican instantáneamente
- Prueba diferentes configuraciones hasta encontrar la ideal

**Sliders Disponibles:**
1. **Tamaño D-Pad** - Ajusta el tamaño de los botones direccionales
2. **Tamaño Botón Salto** - Ajusta el tamaño del botón de salto
3. **Posición D-Pad (Izquierda)** - Mueve los controles horizontalmente
4. **Posición Salto (Derecha)** - Mueve el botón de salto horizontalmente
5. **Opacidad Controles** - Ajusta la transparencia

### 3. Guardar y Probar

- Los cambios se **guardan automáticamente**
- Cierra el menú de opciones
- Juega un nivel para probar la nueva configuración
- Si no te gusta, vuelve a ajustar

### 4. Restaurar Valores

Si quieres volver a la configuración original:
1. Abre Opciones
2. Baja hasta los controles
3. Toca **"RESTAURAR VALORES POR DEFECTO"**

---

## 💾 PERSISTENCIA

La configuración se guarda en **localStorage** y persiste entre sesiones:
- ✅ Se mantiene al cerrar el juego
- ✅ Se mantiene al reiniciar el dispositivo
- ✅ Se aplica automáticamente en todos los niveles

---

## 📱 CASOS DE USO

### Manos Pequeñas
```
Tamaño D-Pad: 45px
Tamaño Salto: 75px
Posición D-Pad: 10px
Posición Salto: 10px
Opacidad: 90%
```

### Manos Grandes
```
Tamaño D-Pad: 65px
Tamaño Salto: 110px
Posición D-Pad: 25px
Posición Salto: 25px
Opacidad: 70%
```

### Pantalla Pequeña
```
Tamaño D-Pad: 42px
Tamaño Salto: 75px
Posición D-Pad: 5px
Posición Salto: 5px
Opacidad: 85%
```

### Pantalla Grande (Tablet)
```
Tamaño D-Pad: 70px
Tamaño Salto: 120px
Posición D-Pad: 40px
Posición Salto: 40px
Opacidad: 75%
```

### Jugador Zurdo
```
(Los controles se pueden ajustar para mayor comodidad)
Posición D-Pad: 30px (más centrado)
Posición Salto: 5px (más cerca del borde)
```

---

## 🔧 IMPLEMENTACIÓN TÉCNICA

### Archivos Creados:

**`control-config.js`** - Sistema de configuración
```javascript
- load() - Carga configuración guardada
- save() - Guarda configuración
- apply() - Aplica configuración a los controles
- reset() - Restaura valores por defecto
```

### Archivos Modificados:

**`index.html`** - Menú de opciones
- ✅ Sección de configuración de controles
- ✅ Vista previa en tiempo real
- ✅ Sliders para cada ajuste
- ✅ Botón de reset

**Todos los niveles (nivel1-5.html):**
- ✅ Script `control-config.js` incluido
- ✅ Configuración aplicada automáticamente al cargar

---

## 📊 DATOS GUARDADOS

Formato en localStorage:
```json
{
  "dpadSize": 52,
  "jumpSize": 90,
  "dpadLeft": 16,
  "jumpRight": 16,
  "opacity": 80
}
```

Clave: `mary_controls`

---

## ✅ VENTAJAS

1. **Accesibilidad** - Jugadores con diferentes tamaños de manos
2. **Comodidad** - Cada jugador puede ajustar a su gusto
3. **Dispositivos** - Funciona en teléfonos y tablets
4. **Preferencias** - Zurdos y diestros pueden personalizar
5. **Visibilidad** - Ajustar opacidad según preferencia

---

## 🎮 EXPERIENCIA DE USUARIO

### Antes:
- ❌ Controles fijos
- ❌ Tamaño único para todos
- ❌ Posición no ajustable
- ❌ Opacidad fija

### Después:
- ✅ Controles personalizables
- ✅ 5 ajustes diferentes
- ✅ Vista previa en tiempo real
- ✅ Guardado automático
- ✅ Restauración fácil

---

## 🚀 CÓMO PROBAR

1. **Compila el juego**
2. **Abre el menú principal**
3. **Toca el botón ⚙ Opciones**
4. **Desplázate hasta "CONFIGURAR CONTROLES TÁCTILES"**
5. **Mueve los sliders** y observa la vista previa
6. **Cierra el menú**
7. **Juega un nivel** para probar
8. **Ajusta según necesites**

---

## 📝 NOTAS

- Los cambios se aplican **instantáneamente**
- La configuración es **global** (afecta todos los niveles)
- Se puede **resetear** en cualquier momento
- **No afecta** los controles de teclado

---

## 🎉 RESULTADO

Ahora cada jugador puede:
- ✅ Ajustar el tamaño de los controles
- ✅ Mover los controles a su posición preferida
- ✅ Cambiar la opacidad según su gusto
- ✅ Guardar su configuración personalizada
- ✅ Jugar con máxima comodidad

**¡Controles perfectos para cada jugador!** 🎮✨
