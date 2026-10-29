// Hệ thống thuyết minh âm thanh tiếng Việt truyền cảm
export interface AudioPlayerState {
  isPlaying: boolean;
  isPaused: boolean;
  rate: number;
  currentText: string;
}

class TTSService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private onStateChangeCallback: ((state: AudioPlayerState) => void) | null = null;
  private state: AudioPlayerState = {
    isPlaying: false,
    isPaused: false,
    rate: 1.0,
    currentText: ''
  };

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public subscribe(callback: (state: AudioPlayerState) => void) {
    this.onStateChangeCallback = callback;
    callback(this.state);
  }

  private notify() {
    if (this.onStateChangeCallback) {
      this.onStateChangeCallback({ ...this.state });
    }
  }

  public speak(text: string, rate: number = 1.0) {
    if (!this.synth) {
      console.warn('Trình duyệt không hỗ trợ tổng hợp giọng nói trực tiếp.');
      return;
    }

    this.stop();

    this.state.currentText = text;
    this.state.rate = rate;
    this.state.isPlaying = true;
    this.state.isPaused = false;
    this.notify();

    // Làm sạch ký hiệu đặc biệt để giọng đọc tự nhiên
    const cleanText = text.replace(/[*#_`]/g, '').trim();
    this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance.rate = rate;
    this.currentUtterance.lang = 'vi-VN';

    // Tìm giọng tiếng Việt ưu tiên
    const voices = this.synth.getVoices();
    const vietVoice = voices.find(v => v.lang.includes('vi') || v.name.toLowerCase().includes('vietnam') || v.name.toLowerCase().includes('vietnamese'));
    if (vietVoice) {
      this.currentUtterance.voice = vietVoice;
    }

    this.currentUtterance.onend = () => {
      this.state.isPlaying = false;
      this.state.isPaused = false;
      this.notify();
    };

    this.currentUtterance.onerror = (e) => {
      console.error('Lỗi phát âm thanh:', e);
      this.state.isPlaying = false;
      this.state.isPaused = false;
      this.notify();
    };

    this.synth.speak(this.currentUtterance);
  }

  public pause() {
    if (this.synth && this.state.isPlaying && !this.state.isPaused) {
      this.synth.pause();
      this.state.isPaused = true;
      this.notify();
    }
  }

  public resume() {
    if (this.synth && this.state.isPlaying && this.state.isPaused) {
      this.synth.resume();
      this.state.isPaused = false;
      this.notify();
    }
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.state.isPlaying = false;
      this.state.isPaused = false;
      this.notify();
    }
  }

  public setRate(rate: number) {
    this.state.rate = rate;
    if (this.state.isPlaying && this.state.currentText) {
      this.speak(this.state.currentText, rate);
    } else {
      this.notify();
    }
  }
}

export const ttsService = new TTSService();
