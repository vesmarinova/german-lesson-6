import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TtsService {
  private synth = window.speechSynthesis;
  private voice: SpeechSynthesisVoice | null = null;
  private isSpeaking = signal(false);

  readonly speaking = this.isSpeaking.asReadonly();

  constructor() {
    this.initVoice();
  }

  private initVoice(): void {
    const loadVoices = () => {
      const voices = this.synth.getVoices();
      this.voice = voices.find(v => v.lang.startsWith('de')) ||
                   voices.find(v => v.lang === 'de-DE') ||
                   null;
    };

    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  speak(text: string, rate: number = 0.9): void {
    if (this.synth.speaking) {
      this.synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = rate;
    utterance.pitch = 1;

    if (this.voice) {
      utterance.voice = this.voice;
    }

    utterance.onstart = () => this.isSpeaking.set(true);
    utterance.onend = () => this.isSpeaking.set(false);
    utterance.onerror = () => this.isSpeaking.set(false);

    this.synth.speak(utterance);
  }

  speakSequence(texts: string[], delayMs: number = 500): void {
    if (texts.length === 0) return;

    let index = 0;
    const speakNext = () => {
      if (index < texts.length) {
        const utterance = new SpeechSynthesisUtterance(texts[index]);
        utterance.lang = 'de-DE';
        utterance.rate = 0.85;

        if (this.voice) {
          utterance.voice = this.voice;
        }

        utterance.onstart = () => this.isSpeaking.set(true);
        utterance.onend = () => {
          index++;
          if (index < texts.length) {
            setTimeout(speakNext, delayMs);
          } else {
            this.isSpeaking.set(false);
          }
        };
        utterance.onerror = () => {
          this.isSpeaking.set(false);
        };

        this.synth.speak(utterance);
      }
    };

    this.synth.cancel();
    speakNext();
  }

  stop(): void {
    this.synth.cancel();
    this.isSpeaking.set(false);
  }

  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }
}
