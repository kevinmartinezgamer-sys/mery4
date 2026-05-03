// ══════════════════════════════════════
//  FUNCIONES COMUNES PARA TODOS LOS NIVELES
// ══════════════════════════════════════

// Sistema de progreso
const SAVE_KEY = 'mary_game_progress';

function loadProgress() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return { level: 1, coins: 0, volume: 70 };
    }
  }
  return { level: 1, coins: 0, volume: 70 };
}

function saveProgress(data) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function unlockNextLevel(currentLevel, coinsCollected) {
  const progress = loadProgress();
  
  // Actualizar nivel máximo desbloqueado
  if (currentLevel >= progress.level) {
    progress.level = currentLevel + 1;
  }
  
  // Sumar monedas
  progress.coins += coinsCollected;
  
  saveProgress(progress);
}

function goToNextLevel(currentLevel) {
  const nextLevel = currentLevel + 1;
  if (nextLevel <= 5) {
    // Pequeño delay para que el jugador vea la pantalla de victoria
    setTimeout(() => {
      window.location.href = 'nivel' + nextLevel + '.html';
    }, 3000);
  } else {
    // Ya completó todos los niveles, volver al menú
    setTimeout(() => {
      window.location.href = '../index.html';
    }, 4000);
  }
}

function goToMenu() {
  window.location.href = '../index.html';
}

// Botón de volver al menú
function setupBackButton() {
  const backBtn = document.getElementById('backBtn');
  if (backBtn) {
    backBtn.addEventListener('click', goToMenu);
  }
}

// Cargar volumen de audio
function getVolume() {
  const progress = loadProgress();
  return (progress.volume || 70) / 100;
}
