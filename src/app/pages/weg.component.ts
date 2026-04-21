import { Component, output } from '@angular/core';
import { DialogPanelComponent } from '../components/dialog-panel.component';
import { GrammarBoxComponent } from '../components/grammar-box.component';
import { ZAUBERPLAN_DIALOG, WEG_KRANKENHAUS_DIALOG } from '../data/dialogs';
import { DIRECTIONS, DIRECTION_PLACES } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-weg',
  standalone: true,
  imports: [DialogPanelComponent, GrammarBoxComponent],
  template: `
    <div class="page">
      <h2>Wegbeschreibung</h2>
      <p class="subtitle">Указания за път</p>

      <div class="directions-grid">
        @for (dir of directions; track dir.id) {
          <div class="direction-card" (click)="speak(dir.german)">
            <span class="icon">{{ dir.icon }}</span>
            <span class="german">{{ dir.german }}</span>
            <span class="bulgarian">{{ dir.bulgarian }}</span>
          </div>
        }
      </div>

      <app-grammar-box title="Важни места">
        <div class="places-list">
          @for (place of places; track place.id) {
            <span class="place" (click)="speak(place.german)">
              <strong>{{ place.german }}</strong> — {{ place.bulgarian }}
            </span>
          }
        </div>
      </app-grammar-box>

      <app-dialog-panel
        title="Der Zauberstadtplan (Вълшебният план)"
        [lines]="zauberplanDialog"
      />

      <app-dialog-panel
        title="Weg zum Krankenhaus (Път до болницата)"
        [lines]="wegDialog"
      />

      <button class="btn-primary btn-next" (click)="next.emit()">
        Към игрите! →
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

    .directions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .direction-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: white;
      border-radius: 0.75rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.12);
      }

      .icon {
        font-size: 2rem;
      }

      .german {
        font-weight: 600;
        color: #2D3748;
        font-size: 0.875rem;
      }

      .bulgarian {
        color: #718096;
        font-size: 0.75rem;
      }
    }

    .places-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .place {
      cursor: pointer;
      padding: 0.375rem 0.75rem;
      background: white;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      transition: background 0.2s;

      &:hover {
        background: #EBF4FF;
      }

      strong {
        color: #4A90D9;
      }
    }

    app-dialog-panel {
      display: block;
      margin-bottom: 1.5rem;
    }

    .btn-next {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 0 auto;
    }
  `]
})
export class WegComponent {
  next = output<void>();

  directions = DIRECTIONS;
  places = DIRECTION_PLACES;
  zauberplanDialog = ZAUBERPLAN_DIALOG;
  wegDialog = WEG_KRANKENHAUS_DIALOG;

  constructor(private tts: TtsService) {}

  speak(text: string): void {
    this.tts.speak(text);
  }
}
