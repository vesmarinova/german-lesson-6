import { Component, input } from '@angular/core';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-speak-button',
  standalone: true,
  template: `
    <button
      class="speak-btn"
      [class.speaking]="tts.speaking()"
      (click)="speak()"
      [disabled]="tts.speaking()"
      [attr.aria-label]="'Слушай: ' + text()"
    >
      <span class="icon">{{ tts.speaking() ? '...' : '🔊' }}</span>
      @if (showLabel()) {
        <span class="label">Слушай</span>
      }
    </button>
  `,
  styles: [`
    .speak-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(74, 144, 217, 0.1);
      color: #4A90D9;
      border: none;
      border-radius: 0.5rem;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.2s ease;
      min-height: 44px;

      &:hover:not(:disabled) {
        background: rgba(74, 144, 217, 0.2);
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.7;
      }

      &.speaking {
        animation: pulse 1s infinite;
      }

      .icon {
        font-size: 1.25rem;
      }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
  `]
})
export class SpeakButtonComponent {
  text = input.required<string>();
  showLabel = input(false);

  constructor(public tts: TtsService) {}

  speak(): void {
    this.tts.speak(this.text());
  }
}
