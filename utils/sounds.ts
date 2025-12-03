export class SoundManager {
  private audioContext: AudioContext | null = null;
  private tickAudio: HTMLAudioElement | null = null;
  private completionAudio: HTMLAudioElement | null = null;
  private tickInterval: NodeJS.Timeout | null = null;
  private enabled: boolean = true;
  private tickEnabled: boolean = true;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        this.completionAudio = new Audio('/sounds/complete.mp3');
        this.completionAudio.preload = 'auto';
        this.tickAudio = new Audio('/sounds/tick.mp3');
        this.tickAudio.preload = 'auto';
      } catch (e) {
        console.error('Failed to initialize audio:', e);
      }
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopTick();
    }
  }

  setTickEnabled(enabled: boolean): void {
    this.tickEnabled = enabled;
    if (!enabled) {
      this.stopTick();
    }
  }

  playCompletion(): void {
    if (!this.enabled) return;
    
    if (this.completionAudio) {
      try {
        this.completionAudio.currentTime = 0;
        this.completionAudio.play().catch(() => {
          this.playBeep();
        });
      } catch (e) {
        this.playBeep();
      }
    } else {
      this.playBeep();
    }
  }

  private playBeep(): void {
    if (!this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.3);
    } catch (e) {
      console.error('Error playing beep:', e);
    }
  }

  startTick(): void {
    if (!this.tickEnabled || !this.enabled || this.tickInterval) return;
    
    this.tickInterval = setInterval(() => {
      this.playTick();
    }, 1000);
  }

  stopTick(): void {
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
      this.tickInterval = null;
    }
  }

  private playTick(): void {
    if (this.tickAudio) {
      try {
        this.tickAudio.currentTime = 0;
        this.tickAudio.play().catch(() => {
          this.playBeepTick();
        });
      } catch (e) {
        this.playBeepTick();
      }
    } else if (this.audioContext) {
      this.playBeepTick();
    }
  }

  private playBeepTick(): void {
    if (!this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.1);
    } catch (e) {
      console.error('Error playing tick:', e);
    }
  }

  destroy(): void {
    this.stopTick();
    if (this.audioContext) {
      this.audioContext.close();
    }
  }
}

