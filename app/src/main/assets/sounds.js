// ══════════════════════════════════════
//  SISTEMA DE SONIDOS CON WEB AUDIO API
//  Genera sonidos procedurales sin archivos
// ══════════════════════════════════════

const AudioEngine = {
  ctx: null,
  volume: 0.7,
  
  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      // Cargar volumen guardado
      const saved = localStorage.getItem('mary_game_progress');
      if (saved) {
        const data = JSON.parse(saved);
        this.volume = (data.volume || 70) / 100;
      }
    } catch (e) {
      console.warn('Audio no disponible');
    }
  },

  play(type) {
    if (!this.ctx) return;
    
    switch(type) {
      case 'jump': this.playJump(); break;
      case 'coin': this.playCoin(); break;
      case 'die': this.playDie(); break;
      case 'win': this.playWin(); break;
      case 'step': this.playStep(); break;
      case 'hurt': this.playHurt(); break;
      case 'slide': this.playSlide(); break;
    }
  },

  playJump() {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(this.volume * 0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.15);
  },

  playCoin() {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(this.volume * 0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.1);
  },

  playDie() {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.4);
    
    gain.gain.setValueAtTime(this.volume * 0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.4);
  },

  playWin() {
    // Melodía de victoria
    const notes = [523, 659, 784, 1047]; // Do, Mi, Sol, Do alto
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.15);
      gain.gain.setValueAtTime(this.volume * 0.3, this.ctx.currentTime + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + i * 0.15 + 0.3);
      
      osc.start(this.ctx.currentTime + i * 0.15);
      osc.stop(this.ctx.currentTime + i * 0.15 + 0.3);
    });
  },

  playStep() {
    const noise = this.ctx.createBufferSource();
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.05, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < buffer.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    
    const gain = this.ctx.createGain();
    gain.gain.value = this.volume * 0.1;
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(this.ctx.currentTime);
  },

  playHurt() {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.2);
    
    gain.gain.setValueAtTime(this.volume * 0.35, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.2);
  },

  playSlide() {
    const noise = this.ctx.createBufferSource();
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.3, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < buffer.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / buffer.length);
    }
    
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    
    const gain = this.ctx.createGain();
    gain.gain.value = this.volume * 0.15;
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(this.ctx.currentTime);
  },

  // Música ambiente suave
  playAmbient() {
    if (!this.ctx || this.ambientPlaying) return;
    this.ambientPlaying = true;
    
    const playNote = () => {
      if (!this.ambientPlaying) return;
      
      const notes = [261.63, 293.66, 329.63, 349.23, 392.00]; // Do, Re, Mi, Fa, Sol
      const note = notes[Math.floor(Math.random() * notes.length)];
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.frequency.setValueAtTime(note, this.ctx.currentTime);
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(this.volume * 0.08, this.ctx.currentTime + 0.5);
      gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 3);
      
      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + 3);
      
      setTimeout(playNote, 2000 + Math.random() * 3000);
    };
    
    playNote();
  },

  stopAmbient() {
    this.ambientPlaying = false;
  }
};

// Inicializar al cargar
if (typeof window !== 'undefined') {
  window.AudioEngine = AudioEngine;
  // Inicializar con interacción del usuario
  document.addEventListener('click', () => {
    if (!AudioEngine.ctx) AudioEngine.init();
  }, { once: true });
}
