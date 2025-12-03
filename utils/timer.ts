export type TimerPhase = 'work' | 'shortBreak' | 'longBreak';

export interface TimerState {
  phase: TimerPhase;
  timeLeft: number;
  isRunning: boolean;
  currentPomodoro: number;
  pomodorosCompleted: number;
  dailyPomodoros: number;
}

export interface TimerConfig {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  pomodorosPerRound: number;
}

export class Timer {
  private state: TimerState;
  private config: TimerConfig;
  private intervalId: NodeJS.Timeout | null = null;
  private tickCallback?: () => void;
  private phaseChangeCallback?: (phase: TimerPhase) => void;
  private completionCallback?: () => void;
  private endTimestamp: number | null = null;

  constructor(config: TimerConfig, initialState?: Partial<TimerState>) {
    this.config = config;
    this.state = {
      phase: 'work',
      timeLeft: config.workDuration * 60,
      isRunning: false,
      currentPomodoro: 1,
      pomodorosCompleted: 0,
      dailyPomodoros: 0,
      ...initialState,
    };
  }

  getState(): TimerState {
    return { ...this.state };
  }

  setTickCallback(callback: () => void): void {
    this.tickCallback = callback;
  }

  setPhaseChangeCallback(callback: (phase: TimerPhase) => void): void {
    this.phaseChangeCallback = callback;
  }

  setCompletionCallback(callback: () => void): void {
    this.completionCallback = callback;
  }

  start(): void {
    if (this.state.isRunning) return;
    
    this.state.isRunning = true;
    this.endTimestamp = Date.now() + this.state.timeLeft * 1000;
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  pause(): void {
    if (!this.state.isRunning) return;
    
    this.state.isRunning = false;
    if (this.endTimestamp) {
      const remaining = Math.max(0, Math.floor((this.endTimestamp - Date.now()) / 1000));
      this.state.timeLeft = remaining;
      this.endTimestamp = null;
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  reset(): void {
    this.pause();
    this.endTimestamp = null;
    this.state.phase = 'work';
    this.state.timeLeft = this.config.workDuration * 60;
    this.state.currentPomodoro = 1;
    this.state.pomodorosCompleted = 0;
  }

  skip(): void {
    this.pause();
    this.completePhase();
  }

  private tick(): void {
    if (this.state.timeLeft > 0) {
      this.state.timeLeft--;
      if (this.tickCallback) {
        this.tickCallback();
      }
    } else {
      this.completePhase();
    }
  }

  private completePhase(): void {
    this.endTimestamp = null;
    
    if (this.state.phase === 'work') {
      this.state.pomodorosCompleted++;
      this.state.dailyPomodoros++;
      
      const isRoundComplete = this.state.currentPomodoro >= this.config.pomodorosPerRound;
      
      if (isRoundComplete) {
        this.state.phase = 'longBreak';
        this.state.timeLeft = this.config.longBreakDuration * 60;
        this.state.currentPomodoro = 1;
      } else {
        this.state.phase = 'shortBreak';
        this.state.timeLeft = this.config.shortBreakDuration * 60;
        this.state.currentPomodoro++;
      }
    } else {
      this.state.phase = 'work';
      this.state.timeLeft = this.config.workDuration * 60;
    }

    if (this.phaseChangeCallback) {
      this.phaseChangeCallback(this.state.phase);
    }

    if (this.completionCallback) {
      this.completionCallback();
    }

    if (this.state.isRunning) {
      this.start();
    }
  }

  updateConfig(config: TimerConfig): void {
    this.config = config;
    if (this.state.phase === 'work') {
      this.state.timeLeft = config.workDuration * 60;
    } else if (this.state.phase === 'shortBreak') {
      this.state.timeLeft = config.shortBreakDuration * 60;
    } else {
      this.state.timeLeft = config.longBreakDuration * 60;
    }
  }

  setDailyPomodoros(count: number): void {
    this.state.dailyPomodoros = count;
  }

  getTimeLeftFromTimestamp(): number {
    if (!this.state.isRunning || !this.endTimestamp) {
      return this.state.timeLeft;
    }
    const remaining = Math.max(0, Math.floor((this.endTimestamp - Date.now()) / 1000));
    return remaining;
  }

  destroy(): void {
    this.pause();
  }
}

