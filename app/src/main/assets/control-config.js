// ══════════════════════════════════════
//  SISTEMA DE CONFIGURACIÓN DE CONTROLES
// ══════════════════════════════════════

const ControlConfig = {
  // Configuración por defecto
  defaults: {
    dpadSize: 52,
    dpadBottom: 16,
    dpadLeft: 16,
    jumpSize: 90,
    jumpBottom: 16,
    jumpRight: 16,
    opacity: 0.8,
  },

  // Cargar configuración guardada
  load() {
    const saved = localStorage.getItem('mary_controls');
    if (saved) {
      try {
        return { ...this.defaults, ...JSON.parse(saved) };
      } catch (e) {
        return { ...this.defaults };
      }
    }
    return { ...this.defaults };
  },

  // Guardar configuración
  save(config) {
    localStorage.setItem('mary_controls', JSON.stringify(config));
  },

  // Aplicar configuración a los controles
  apply(config) {
    const controls = document.getElementById('controls');
    const dpad = document.querySelector('.dpad');
    const jumpBtn = document.getElementById('btn-jump');

    if (controls) {
      controls.style.paddingLeft = `${config.dpadLeft}px`;
      controls.style.paddingRight = `${config.jumpRight}px`;
    }

    if (dpad) {
      const buttons = dpad.querySelectorAll('.btn');
      buttons.forEach(btn => {
        btn.style.width = `${config.dpadSize}px`;
        btn.style.height = `${config.dpadSize}px`;
        btn.style.fontSize = `${Math.floor(config.dpadSize * 0.3)}px`;
      });
      dpad.style.gridTemplateColumns = `${config.dpadSize}px ${config.dpadSize}px ${config.dpadSize}px`;
      dpad.style.gridTemplateRows = `${config.dpadSize}px ${config.dpadSize}px`;
    }

    if (jumpBtn) {
      jumpBtn.style.width = `${config.jumpSize}px`;
      jumpBtn.style.height = `${config.jumpSize}px`;
      jumpBtn.style.fontSize = `${Math.floor(config.jumpSize * 0.3)}px`;
    }

    // Aplicar opacidad
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(btn => {
      const originalOpacity = btn.style.opacity || 1;
      btn.style.opacity = config.opacity / 100;
      
      // Mantener el efecto pressed
      btn.addEventListener('touchstart', () => {
        btn.style.opacity = Math.min(1, (config.opacity / 100) + 0.2);
      });
      btn.addEventListener('touchend', () => {
        btn.style.opacity = config.opacity / 100;
      });
      btn.addEventListener('touchcancel', () => {
        btn.style.opacity = config.opacity / 100;
      });
    });
  },

  // Resetear a valores por defecto
  reset() {
    this.save(this.defaults);
    this.apply(this.defaults);
  }
};

// Inicializar controles al cargar
if (typeof window !== 'undefined') {
  window.ControlConfig = ControlConfig;
  
  // Aplicar configuración guardada al cargar la página
  window.addEventListener('load', () => {
    setTimeout(() => {
      const config = ControlConfig.load();
      ControlConfig.apply(config);
    }, 100);
  });
}
