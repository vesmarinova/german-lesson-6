import { Component, output } from '@angular/core';
import { VocabCardComponent } from '../components/vocab-card.component';
import { GrammarBoxComponent } from '../components/grammar-box.component';
import { BODY_PARTS } from '../data/vocabulary';

@Component({
  selector: 'app-koerper',
  standalone: true,
  imports: [VocabCardComponent, GrammarBoxComponent],
  template: `
    <div class="page">
      <h2>Körperteile</h2>
      <p class="subtitle">Части на тялото</p>

      <app-grammar-box title="Цветен код за родовете">
        <div class="legend">
          <span class="article masculine">der</span> = мъжки род (masculine)
        </div>
        <div class="legend">
          <span class="article feminine">die</span> = женски род (feminine)
        </div>
        <div class="legend">
          <span class="article neuter">das</span> = среден род (neuter)
        </div>
        <div class="legend">
          <span class="article plural">die</span> = множествено число (plural - винаги die!)
        </div>
      </app-grammar-box>

      <div class="columns">
        <div class="column">
          <h3>Единствено число</h3>
          <div class="vocab-list">
            @for (part of bodyParts; track part.id) {
              <app-vocab-card
                [german]="part.german"
                [bulgarian]="part.bulgarian"
                [article]="part.article"
                [gender]="part.gender"
              />
            }
          </div>
        </div>

        <div class="column">
          <h3>Множествено число</h3>
          <div class="vocab-list">
            @for (part of bodyParts; track part.id) {
              @if (part.plural) {
                <app-vocab-card
                  [german]="part.plural"
                  [bulgarian]="getPluralBulgarian(part.bulgarian)"
                  article="die"
                  gender="plural"
                />
              }
            }
          </div>
        </div>
      </div>

      <button class="btn-primary btn-next" (click)="next.emit()">
        Напред: Диалог →
      </button>
    </div>
  `,
  styles: [`
    .page {
      padding: 1.5rem 1rem;
      max-width: 1000px;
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

    .legend {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.5rem;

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
    }

    .columns {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;

      @media (min-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .column {
      h3 {
        text-align: center;
        color: #4A90D9;
        margin-bottom: 1rem;
        font-size: 1.125rem;
      }
    }

    .vocab-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .btn-next {
      display: block;
      width: 100%;
      max-width: 300px;
      margin: 0 auto;
    }
  `]
})
export class KoerperComponent {
  next = output<void>();

  bodyParts = BODY_PARTS.slice(0, 10);

  getPluralBulgarian(singular: string): string {
    const plurals: Record<string, string> = {
      'нос': 'носове',
      'уста': 'усти',
      'ръка': 'ръце',
      'пръст': 'пръсти',
      'ръка (горна)': 'ръце (горни)',
      'коса': 'коси',
      'ухо': 'уши',
      'око': 'очи',
      'крак': 'крака',
      'стъпало': 'стъпала',
    };
    return plurals[singular] || singular;
  }
}
