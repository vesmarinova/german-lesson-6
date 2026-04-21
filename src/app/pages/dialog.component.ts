import { Component, output } from '@angular/core';
import { DialogPanelComponent } from '../components/dialog-panel.component';
import { GrammarBoxComponent } from '../components/grammar-box.component';
import { ZAHNARZT_DIALOG, KEY_PHRASES } from '../data/dialogs';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [DialogPanelComponent, GrammarBoxComponent],
  template: `
    <div class="page">
      <h2>Dialog: Beim Zahnarzt</h2>
      <p class="subtitle">При зъболекаря</p>

      <app-dialog-panel
        title="Историята на Ерик и момчето"
        [lines]="dialogLines"
      />

      <app-grammar-box title="Важни изрази">
        <div class="phrases">
          @for (phrase of keyPhrases; track phrase.german) {
            <div class="phrase" (click)="speak(phrase.german)">
              <strong>{{ phrase.german }}</strong>
              <span class="dash">—</span>
              <span>{{ phrase.bulgarian }}</span>
              @if (phrase.note) {
                <span class="note">({{ phrase.note }})</span>
              }
            </div>
          }
        </div>
      </app-grammar-box>

      <button class="btn-primary btn-next" (click)="next.emit()">
        Напред: Песен →
      </button>
    </div>
  `,
  styles: [`
    .page {
      padding: 1.5rem 1rem;
      max-width: 800px;
      margin: 0 auto;
    }

    h2 {
      text-align: center;
      color: #2D3748;
    }

    .subtitle {
      text-align: center;
      color: #718096;
      margin-bottom: 1.5rem;
    }

    .phrases {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .phrase {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.5rem;
      padding: 0.5rem;
      border-radius: 0.375rem;
      cursor: pointer;
      transition: background 0.2s;

      &:hover {
        background: rgba(74, 144, 217, 0.1);
      }

      strong {
        color: #4A90D9;
      }

      .dash {
        color: #CBD5E0;
      }

      .note {
        color: #A0AEC0;
        font-size: 0.875rem;
        font-style: italic;
      }
    }

    .btn-next {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 1.5rem auto 0;
    }
  `]
})
export class DialogComponent {
  next = output<void>();

  dialogLines = ZAHNARZT_DIALOG;
  keyPhrases = KEY_PHRASES;

  constructor(private tts: TtsService) {}

  speak(text: string): void {
    this.tts.speak(text);
  }
}
