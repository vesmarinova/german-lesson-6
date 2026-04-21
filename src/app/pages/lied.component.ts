import { Component, output } from '@angular/core';
import { SpeakButtonComponent } from '../components/speak-button.component';
import { CopyButtonComponent } from '../components/copy-button.component';
import { WEHWEH_LIED } from '../data/dialogs';
import { ILLNESSES } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-lied',
  standalone: true,
  imports: [SpeakButtonComponent, CopyButtonComponent],
  template: `
    <div class="page">
      <h2>Das Wehweh-Lied</h2>
      <p class="subtitle">Песен за болките</p>

      <div class="song-container">
        <div class="verse">
          <h3>Vers 1</h3>
          @for (line of song.verse1; track line.german) {
            <p class="song-line" (click)="speak(line.german)">
              {{ line.german }}
              <span class="translation">{{ line.bulgarian }}</span>
            </p>
          }
        </div>

        <div class="verse refrain">
          <h3>Refrain</h3>
          @for (line of song.refrain; track line.german) {
            <p class="song-line" (click)="speak(line.german)">
              {{ line.german }}
              <span class="translation">{{ line.bulgarian }}</span>
            </p>
          }
        </div>

        <div class="verse">
          <h3>Vers 2</h3>
          @for (line of song.verse2; track line.german) {
            <p class="song-line" (click)="speak(line.german)">
              {{ line.german }}
              <span class="translation">{{ line.bulgarian }}</span>
            </p>
          }
        </div>

        <div class="verse refrain">
          <h3>Refrain + Finale</h3>
          @for (line of song.refrain; track line.german) {
            <p class="song-line" (click)="speak(line.german)">{{ line.german }}</p>
          }
          @for (line of song.finale; track line.german) {
            <p class="song-line finale" (click)="speak(line.german)">
              {{ line.german }}
              <span class="translation">{{ line.bulgarian }}</span>
            </p>
          }
        </div>
      </div>

      <div class="controls">
        <app-speak-button [text]="fullSongText" [showLabel]="true" />
        <app-copy-button [text]="fullSongTextForCopy" />
      </div>

      <h3 class="section-title">Болести и симптоми</h3>
      <div class="illness-grid">
        @for (illness of illnesses; track illness.id) {
          <div class="illness-card" (click)="speak('Ich habe ' + illness.german)">
            <span class="german">{{ illness.german }}</span>
            <span class="bulgarian">{{ illness.bulgarian }}</span>
          </div>
        }
      </div>

      <button class="btn-primary btn-next" (click)="next.emit()">
        Напред: Глагол wollen →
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

    .song-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .verse {
      background: white;
      border-radius: 0.75rem;
      padding: 1.25rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);

      &.refrain {
        background: linear-gradient(135deg, #EBF4FF 0%, #E6FFFA 100%);
        border-left: 4px solid #4A90D9;
      }

      h3 {
        color: #4A90D9;
        font-size: 1rem;
        margin-bottom: 0.75rem;
      }
    }

    .song-line {
      cursor: pointer;
      padding: 0.375rem 0;
      margin: 0;
      transition: color 0.2s;

      &:hover {
        color: #4A90D9;
      }

      &.finale {
        font-weight: 700;
      }

      .translation {
        display: block;
        color: #718096;
        font-size: 0.875rem;
        font-style: italic;
        margin-left: 1rem;
      }
    }

    .controls {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      margin-bottom: 2rem;
    }

    .section-title {
      text-align: center;
      color: #2D3748;
      margin-bottom: 1rem;
    }

    .illness-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .illness-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
      padding: 1rem;
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      }

      .german {
        font-weight: 600;
        color: #2D3748;
      }

      .bulgarian {
        font-size: 0.875rem;
        color: #718096;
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
export class LiedComponent {
  next = output<void>();

  song = WEHWEH_LIED;
  illnesses = ILLNESSES;

  get fullSongText(): string {
    return [
      ...this.song.verse1.map(l => l.german),
      ...this.song.refrain.map(l => l.german),
      ...this.song.verse2.map(l => l.german),
      ...this.song.refrain.map(l => l.german),
      ...this.song.finale.map(l => l.german),
    ].join('. ');
  }

  get fullSongTextForCopy(): string {
    return `Vers 1:
${this.song.verse1.map(l => l.german).join('\n')}

Refrain:
${this.song.refrain.map(l => l.german).join('\n')}

Vers 2:
${this.song.verse2.map(l => l.german).join('\n')}

Refrain + Finale:
${this.song.refrain.map(l => l.german).join('\n')}
${this.song.finale.map(l => l.german).join('\n')}`;
  }

  constructor(private tts: TtsService) {}

  speak(text: string): void {
    this.tts.speak(text);
  }
}
