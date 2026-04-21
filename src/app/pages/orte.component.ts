import { Component, output } from '@angular/core';
import { VocabCardComponent } from '../components/vocab-card.component';
import { GrammarBoxComponent } from '../components/grammar-box.component';
import { SpeakButtonComponent } from '../components/speak-button.component';
import { CopyButtonComponent } from '../components/copy-button.component';
import { MEDICAL_PLACES } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-orte',
  standalone: true,
  imports: [VocabCardComponent, GrammarBoxComponent, SpeakButtonComponent, CopyButtonComponent],
  template: `
    <div class="page">
      <h2>Medizinische Orte</h2>
      <p class="subtitle">Медицински места</p>

      <div class="vocab-grid">
        @for (place of places; track place.id) {
          <app-vocab-card
            [german]="place.german"
            [bulgarian]="place.bulgarian"
          />
        }
      </div>

      <app-grammar-box title="Граматика: beim = bei dem">
        <p><strong>bei</strong> + <strong>dem</strong> = <strong>beim</strong> (при)</p>
        <p><strong>in</strong> + <strong>dem</strong> = <strong>im</strong> (в)</p>
        <div class="example">
          Ich bin <strong>beim</strong> Arzt. = Аз съм при лекаря.<br>
          Er ist <strong>im</strong> Krankenhaus. = Той е в болницата.
        </div>
      </app-grammar-box>

      <div class="text-box">
        <h3>Текст за слушане</h3>
        <div class="text-content" (click)="speakText()">
          <p>Wo sind die Kinder? Was macht man dort?</p>
          <p>Das Kind ist beim Arzt. Der Arzt untersucht das Kind.</p>
          <p>Das Kind ist beim Zahnarzt. Der Zahnarzt kontrolliert die Zähne.</p>
          <p>Der Hund ist beim Tierarzt. Der Tierarzt hilft dem Hund.</p>
          <p>Das Baby ist bei einer Krankenschwester. Die Krankenschwester gibt eine Spritze.</p>
        </div>
        <div class="text-controls">
          <app-speak-button [text]="listeningText" [showLabel]="true" />
          <app-copy-button [text]="listeningText" />
        </div>
      </div>

      <button class="btn-primary btn-next" (click)="next.emit()">
        Напред: Части на тялото →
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

    .vocab-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .text-box {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      margin-bottom: 1.5rem;

      h3 {
        margin-bottom: 1rem;
      }

      .text-content {
        cursor: pointer;
        padding: 1rem;
        background: #F7FAFC;
        border-radius: 0.5rem;
        margin-bottom: 1rem;

        &:hover {
          background: #EDF2F7;
        }

        p {
          margin-bottom: 0.5rem;
          line-height: 1.8;

          &:last-child {
            margin-bottom: 0;
          }
        }
      }

      .text-controls {
        display: flex;
        justify-content: center;
        gap: 0.75rem;
        flex-wrap: wrap;
      }
    }

    .btn-next {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 0 auto;
    }
  `]
})
export class OrteComponent {
  next = output<void>();

  places = MEDICAL_PLACES;

  listeningText = `Wo sind die Kinder? Was macht man dort?
Das Kind ist beim Arzt. Der Arzt untersucht das Kind.
Das Kind ist beim Zahnarzt. Der Zahnarzt kontrolliert die Zähne.
Der Hund ist beim Tierarzt. Der Tierarzt hilft dem Hund.
Das Baby ist bei einer Krankenschwester. Die Krankenschwester gibt eine Spritze.`;

  constructor(private tts: TtsService) {}

  speakText(): void {
    this.tts.speak(this.listeningText);
  }
}
