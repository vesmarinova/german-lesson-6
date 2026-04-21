import { Component, output } from '@angular/core';
import { DialogPanelComponent } from '../components/dialog-panel.component';
import { GrammarBoxComponent } from '../components/grammar-box.component';
import { CopyButtonComponent } from '../components/copy-button.component';
import { WOLLEN_DIALOG } from '../data/dialogs';
import { WOLLEN_CONJUGATION } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';

@Component({
  selector: 'app-wollen',
  standalone: true,
  imports: [DialogPanelComponent, GrammarBoxComponent, CopyButtonComponent],
  template: `
    <div class="page">
      <h2>Das Verb "wollen"</h2>
      <p class="subtitle">Глаголът "искам"</p>

      <div class="conjugation-card">
        <h3>Спрежение</h3>
        <table>
          <thead>
            <tr>
              <th>Pronomen</th>
              <th>wollen</th>
              <th>Български</th>
            </tr>
          </thead>
          <tbody>
            @for (row of conjugation; track row.pronoun) {
              <tr (click)="speak(row.pronoun + ' ' + row.form)">
                <td>{{ row.pronoun }}</td>
                <td class="verb">{{ row.form }}</td>
                <td class="bulgarian">{{ row.bulgarian }}</td>
              </tr>
            }
          </tbody>
        </table>
        <div class="table-controls">
          <app-copy-button [text]="conjugationText" />
        </div>
      </div>

      <app-grammar-box title="Модален глагол!">
        <p><strong>wollen</strong> е модален глагол. Вторият глагол отива в <strong>края</strong> на изречението:</p>
        <div class="examples">
          <p class="example" (click)="speak('Ich will nach Berlin fahren')">
            Ich <strong>will</strong> nach Berlin <strong>fahren</strong>.
            <span class="translation">(Искам да отида до Берлин.)</span>
          </p>
          <p class="example" (click)="speak('Was will Marion tun')">
            Was <strong>will</strong> Marion <strong>tun</strong>?
            <span class="translation">(Какво иска да прави Марион?)</span>
          </p>
          <p class="example" (click)="speak('Wir wollen Deutsch lernen')">
            Wir <strong>wollen</strong> Deutsch <strong>lernen</strong>.
            <span class="translation">(Искаме да учим немски.)</span>
          </p>
        </div>
      </app-grammar-box>

      <app-dialog-panel
        title="Диалог: Marion und Erik"
        [lines]="dialogLines"
      />

      <div class="questions">
        <h3>Въпроси за разбиране:</h3>
        <ol>
          <li>Was will Marion tun? <span class="hint">(Какво иска да прави Марион?)</span></li>
          <li>Warum hat Marion Angst? <span class="hint">(Защо Марион се страхува?)</span></li>
          <li>Wo ist Marions Onkel? <span class="hint">(Къде е чичото на Марион?)</span></li>
        </ol>
      </div>

      <button class="btn-primary btn-next" (click)="next.emit()">
        Напред: Указания за път →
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

    .conjugation-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      margin-bottom: 1.5rem;
      overflow-x: auto;

      h3 {
        text-align: center;
        color: #4A90D9;
        margin-bottom: 1rem;
      }

      table {
        width: 100%;
        border-collapse: collapse;
      }

      th, td {
        padding: 0.75rem;
        text-align: left;
        border-bottom: 1px solid #E2E8F0;
      }

      th {
        background: #F7FAFC;
        font-weight: 600;
        color: #4A5568;
      }

      tr {
        cursor: pointer;
        transition: background 0.2s;

        &:hover {
          background: #EBF4FF;
        }
      }

      .verb {
        font-weight: 700;
        color: #4A90D9;
      }

      .bulgarian {
        color: #718096;
        font-size: 0.875rem;
      }

      .table-controls {
        margin-top: 1rem;
        display: flex;
        justify-content: center;
      }
    }

    .examples {
      margin-top: 1rem;
    }

    .example {
      cursor: pointer;
      padding: 0.75rem;
      background: white;
      border-radius: 0.5rem;
      margin-bottom: 0.5rem;
      transition: background 0.2s;

      &:hover {
        background: #EBF4FF;
      }

      .translation {
        display: block;
        color: #718096;
        font-size: 0.875rem;
        font-style: italic;
        margin-top: 0.25rem;
      }
    }

    .questions {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      margin: 1.5rem 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);

      h3 {
        color: #2D3748;
        margin-bottom: 1rem;
      }

      ol {
        padding-left: 1.5rem;

        li {
          margin-bottom: 0.75rem;
          color: #2D3748;

          .hint {
            color: #718096;
            font-size: 0.875rem;
          }
        }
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
export class WollenComponent {
  next = output<void>();

  conjugation = WOLLEN_CONJUGATION;
  dialogLines = WOLLEN_DIALOG;

  get conjugationText(): string {
    return this.conjugation.map(r => `${r.pronoun} ${r.form}`).join('\n');
  }

  constructor(private tts: TtsService) {}

  speak(text: string): void {
    this.tts.speak(text);
  }
}
