import { Injectable, signal } from '@angular/core';

export type VoiceGender = 'male' | 'female';

@Injectable({
  providedIn: 'root'
})
export class TtsService {
  private synth = window.speechSynthesis;
  private maleVoice: SpeechSynthesisVoice | null = null;
  private femaleVoice: SpeechSynthesisVoice | null = null;
  private defaultVoice: SpeechSynthesisVoice | null = null;
  private isSpeaking = signal(false);
  private voicesLoaded = signal(false);

  readonly speaking = this.isSpeaking.asReadonly();

  constructor() {
    this.initVoices();
  }

  private initVoices(): void {
    const loadVoices = () => {
      const voices = this.synth.getVoices();
      const germanVoices = voices.filter(v =>
        v.lang.startsWith('de') || v.lang === 'de-DE'
      );

      console.log('Available German voices:', germanVoices.map(v => ({
        name: v.name,
        lang: v.lang
      })));

      // Try to find distinct male and female German voices
      // Common naming patterns for voice gender
      this.femaleVoice = germanVoices.find(v =>
        /anna|petra|marlene|vicki|female|frau/i.test(v.name)
      ) || null;

      this.maleVoice = germanVoices.find(v =>
        /hans|stefan|conrad|male|mann|daniel/i.test(v.name) &&
        v !== this.femaleVoice
      ) || null;

      // Default to any German voice
      this.defaultVoice = germanVoices[0] || null;

      // If we only found one, try to use pitch to differentiate
      if (!this.maleVoice && this.femaleVoice) {
        this.maleVoice = this.femaleVoice; // Will use lower pitch
      }
      if (!this.femaleVoice && this.maleVoice) {
        this.femaleVoice = this.maleVoice; // Will use higher pitch
      }
      if (!this.maleVoice && !this.femaleVoice && this.defaultVoice) {
        this.maleVoice = this.defaultVoice;
        this.femaleVoice = this.defaultVoice;
      }

      this.voicesLoaded.set(true);
    };

    // Voices may load async
    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
    // Fallback timeout for browsers that don't fire onvoiceschanged
    setTimeout(loadVoices, 100);
  }

  private getVoice(gender?: VoiceGender): SpeechSynthesisVoice | null {
    if (gender === 'male') return this.maleVoice || this.defaultVoice;
    if (gender === 'female') return this.femaleVoice || this.defaultVoice;
    return this.defaultVoice;
  }

  private getPitch(gender?: VoiceGender): number {
    // If we're using the same voice for both genders, differentiate with pitch
    if (this.maleVoice === this.femaleVoice) {
      if (gender === 'male') return 0.8;
      if (gender === 'female') return 1.2;
    }
    return 1;
  }

  speak(text: string, rate: number = 0.9, gender?: VoiceGender): void {
    if (this.synth.speaking) {
      this.synth.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = rate;
    utterance.pitch = this.getPitch(gender);

    const voice = this.getVoice(gender);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => this.isSpeaking.set(true);
    utterance.onend = () => this.isSpeaking.set(false);
    utterance.onerror = () => this.isSpeaking.set(false);

    this.synth.speak(utterance);
  }

  speakDialog(lines: { text: string; gender: VoiceGender }[], delayMs: number = 600): void {
    if (lines.length === 0) return;

    this.synth.cancel();
    let index = 0;

    const speakNext = () => {
      if (index < lines.length) {
        const line = lines[index];
        const utterance = new SpeechSynthesisUtterance(line.text);
        utterance.lang = 'de-DE';
        utterance.rate = 0.85;
        utterance.pitch = this.getPitch(line.gender);

        const voice = this.getVoice(line.gender);
        if (voice) {
          utterance.voice = voice;
        }

        utterance.onstart = () => this.isSpeaking.set(true);
        utterance.onend = () => {
          index++;
          if (index < lines.length) {
            setTimeout(speakNext, delayMs);
          } else {
            this.isSpeaking.set(false);
          }
        };
        utterance.onerror = () => this.isSpeaking.set(false);

        this.synth.speak(utterance);
      }
    };

    speakNext();
  }

  speakSequence(texts: string[], delayMs: number = 500): void {
    if (texts.length === 0) return;

    this.synth.cancel();
    let index = 0;

    const speakNext = () => {
      if (index < texts.length) {
        const utterance = new SpeechSynthesisUtterance(texts[index]);
        utterance.lang = 'de-DE';
        utterance.rate = 0.85;

        if (this.defaultVoice) {
          utterance.voice = this.defaultVoice;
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
        utterance.onerror = () => this.isSpeaking.set(false);

        this.synth.speak(utterance);
      }
    };

    speakNext();
  }

  stop(): void {
    this.synth.cancel();
    this.isSpeaking.set(false);
  }

  isSupported(): boolean {
    return 'speechSynthesis' in window;
  }

  hasGermanVoice(): boolean {
    return this.defaultVoice !== null;
  }
}
