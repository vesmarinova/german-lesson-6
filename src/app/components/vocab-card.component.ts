import { Component, input } from '@angular/core';
import { Gender } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-vocab-card',
  standalone: true,
  template: `
    <div class="vocab-card" (click)="speak()" [attr.role]="'button'" tabindex="0" (keydown.enter)="speak()">
      @if (article()) {
        <span class="article" [class]="gender()">{{ article() }}</span>
      }
      <span class="german">{{ german() }}</span>
      <span class="bulgarian">{{ bulgarian() }}</span>
      @if (plural()) {
        <span class="plural">Pl: die {{ plural() }}</span>
      }
    </div>
  `,
  styles: [`
    .vocab-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: white;
      border-radius: 0.75rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: center;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.12);
      }

      &:active {
        transform: translateY(0);
      }
    }

    .article {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 0.375rem;
      font-weight: 700;
      font-size: 0.875rem;

      &.masculine {
        color: #4299E1;
        background: rgba(66, 153, 225, 0.1);
      }
      &.feminine {
        color: #ED64A6;
        background: rgba(237, 100, 166, 0.1);
      }
      &.neuter {
        color: #48BB78;
        background: rgba(72, 187, 120, 0.1);
      }
      &.plural {
        color: #9F7AEA;
        background: rgba(159, 122, 234, 0.1);
      }
    }

    .german {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2D3748;
    }

    .bulgarian {
      font-size: 0.875rem;
      color: #718096;
    }

    .plural {
      font-size: 0.75rem;
      color: #9F7AEA;
      font-style: italic;
    }
  `]
})
export class VocabCardComponent {
  german = input.required<string>();
  bulgarian = input.required<string>();
  article = input<string>();
  gender = input<Gender>();
  plural = input<string>();

  constructor(private tts: TtsService) {}

  speak(): void {
    const text = this.article() ? `${this.article()} ${this.german()}` : this.german();
    this.tts.speak(text);
  }
}
