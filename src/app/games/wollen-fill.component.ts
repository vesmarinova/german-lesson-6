import { Component, signal } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { WOLLEN_FILL_QUESTIONS } from '../data/games';
import { GameQuestion } from '../data/vocabulary';

@Component({
  selector: 'app-wollen-fill',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Wollen Fill-in</h2>
        <div class="stats">
          <span class="score">{{ gameService.score() }} pts</span>
          <span class="progress">{{ currentIndex() + 1 }}/{{ questions.length }}</span>
        </div>
      </div>

      @if (!gameOver()) {
        <div class="question-card">
          <p class="instruction">Попълни правилната форма на "wollen":</p>

          <div class="sentence-row">
            <p class="sentence">{{ currentQuestion().question }}</p>
            <button class="btn-speak-small" (click)="speakSentence()">🔊</button>
          </div>

          <div class="options">
            @for (option of currentQuestion().options; track $index) {
              <button
                class="option-btn"
                [class.correct]="showResult() && $index === currentQuestion().correctIndex"
                [class.wrong]="showResult() && selectedIndex() === $index && $index !== currentQuestion().correctIndex"
                [disabled]="showResult()"
                (click)="selectAnswer($index, option)"
              >
                {{ option }}
              </button>
            }
          </div>

          @if (showResult()) {
            <div class="feedback" [class.correct]="isCorrect()">
              {{ isCorrect() ? 'Правилно! ✓' : 'Грешка! ✗' }}
              @if (!isCorrect()) {
                <span class="correct-answer">
                  Верен отговор: {{ currentQuestion().options[currentQuestion().correctIndex] }}
                </span>
              }
            </div>
            <button class="btn-primary" (click)="nextQuestion()">
              {{ isLastQuestion() ? 'Виж резултата' : 'Следващ →' }}
            </button>
          }
        </div>

        <div class="hint-box">
          <h4>Помни:</h4>
          <table>
            @for (row of hintRows; track row.pronoun) {
              <tr (click)="speakConjugation(row.pronoun, row.form)">
                <td>{{ row.pronoun }}</td>
                <td>{{ row.form }}</td>
              </tr>
            }
          </table>
        </div>
      } @else {
        <div class="result">
          <div class="trophy">🏆</div>
          <h3>Браво!</h3>
          <p class="final-score">{{ gameService.score() }} точки</p>
          <div class="stars">
            @for (i of [1,2,3]; track i) {
              <span [class.filled]="i <= finalStars()">★</span>
            }
          </div>
          <button class="btn-primary" (click)="restart()">Играй отново</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .game {
      padding: 1.5rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;

      h2 { margin: 0; font-size: 1.25rem; }

      .stats {
        display: flex;
        gap: 0.75rem;

        .score, .progress {
          padding: 0.375rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.875rem;
        }
        .score { background: #4A90D9; color: white; font-weight: 600; }
        .progress { background: #E2E8F0; }
      }
    }

    .question-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);

      .instruction {
        color: #718096;
        font-size: 0.875rem;
        margin-bottom: 0.5rem;
      }

      .sentence-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
      }

      .sentence {
        font-size: 1.25rem;
        font-weight: 600;
        text-align: center;
        padding: 1rem;
        background: #F7FAFC;
        border-radius: 0.5rem;
        margin: 0;
        flex: 1;
      }

      .btn-speak-small {
        padding: 0.75rem;
        background: #EBF4FF;
        border: none;
        border-radius: 0.5rem;
        cursor: pointer;
        font-size: 1.25rem;

        &:hover {
          background: #D4E5FA;
        }
      }
    }

    .options {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
    }

    .option-btn {
      padding: 0.875rem;
      background: #F7FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;

      &:hover:not(:disabled) {
        border-color: #4A90D9;
        background: #EBF4FF;
      }

      &.correct { background: #C6F6D5; border-color: #48BB78; }
      &.wrong { background: #FED7D7; border-color: #F56565; }
      &:disabled { cursor: default; }
    }

    .feedback {
      text-align: center;
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 0.5rem;
      font-weight: 600;

      &.correct { background: #C6F6D5; color: #276749; }
      &:not(.correct) { background: #FED7D7; color: #C53030; }

      .correct-answer {
        display: block;
        margin-top: 0.5rem;
        font-weight: 400;
        font-size: 0.875rem;
      }
    }

    .hint-box {
      margin-top: 1.5rem;
      background: #FFFBEB;
      border: 1px solid #F5A623;
      border-radius: 0.5rem;
      padding: 1rem;

      h4 {
        margin: 0 0 0.5rem;
        color: #B7791F;
        font-size: 0.875rem;
      }

      table {
        width: 100%;
        font-size: 0.875rem;

        tr {
          cursor: pointer;
          &:hover { background: rgba(245, 166, 35, 0.2); }
        }

        td {
          padding: 0.25rem 0.5rem;
          &:first-child { color: #718096; }
          &:last-child { font-weight: 600; color: #4A90D9; }
        }
      }
    }

    .result {
      text-align: center;
      padding: 2rem;
      background: white;
      border-radius: 0.75rem;

      .trophy { font-size: 4rem; margin-bottom: 1rem; }
      h3 { margin-bottom: 0.5rem; }
      .final-score { font-size: 1.5rem; font-weight: 700; color: #4A90D9; margin-bottom: 1rem; }
      .stars { font-size: 2rem; margin-bottom: 1.5rem; span { color: #E2E8F0; &.filled { color: #F5A623; } } }
    }
  `]
})
export class WollenFillComponent {
  questions = WOLLEN_FILL_QUESTIONS;

  hintRows = [
    { pronoun: 'ich', form: 'will' },
    { pronoun: 'du', form: 'willst' },
    { pronoun: 'er/sie/es', form: 'will' },
    { pronoun: 'wir', form: 'wollen' },
    { pronoun: 'ihr', form: 'wollt' },
    { pronoun: 'sie/Sie', form: 'wollen' },
  ];

  currentIndex = signal(0);
  selectedIndex = signal(-1);
  showResult = signal(false);
  gameOver = signal(false);
  finalStars = signal(0);

  constructor(
    public gameService: GameService,
    private tts: TtsService
  ) {
    this.gameService.startGame();
  }

  currentQuestion(): GameQuestion {
    return this.questions[this.currentIndex()];
  }

  isCorrect(): boolean {
    return this.selectedIndex() === this.currentQuestion().correctIndex;
  }

  isLastQuestion(): boolean {
    return this.currentIndex() === this.questions.length - 1;
  }

  speakSentence(): void {
    const sentence = this.currentQuestion().question.replace('___', this.currentQuestion().options[this.currentQuestion().correctIndex]);
    this.tts.speak(sentence);
  }

  speakConjugation(pronoun: string, form: string): void {
    this.tts.speak(`${pronoun} ${form}`);
  }

  selectAnswer(index: number, option: string): void {
    this.selectedIndex.set(index);
    this.showResult.set(true);
    this.gameService.answerQuestion(index === this.currentQuestion().correctIndex);

    // Speak the complete sentence with correct answer
    const sentence = this.currentQuestion().question.replace('___', this.currentQuestion().options[this.currentQuestion().correctIndex]);
    setTimeout(() => this.tts.speak(sentence), 500);
  }

  nextQuestion(): void {
    if (this.isLastQuestion()) {
      const result = this.gameService.finishGame('wollen', this.questions.length);
      this.finalStars.set(result.stars);
      this.gameOver.set(true);
    } else {
      this.currentIndex.update(i => i + 1);
      this.selectedIndex.set(-1);
      this.showResult.set(false);
    }
  }

  restart(): void {
    this.currentIndex.set(0);
    this.selectedIndex.set(-1);
    this.showResult.set(false);
    this.gameOver.set(false);
    this.gameService.startGame();
  }
}
