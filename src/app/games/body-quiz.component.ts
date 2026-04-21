import { Component, signal } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { BODY_QUIZ_QUESTIONS } from '../data/games';
import { GameQuestion } from '../data/vocabulary';

@Component({
  selector: 'app-body-quiz',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Body Parts Quiz</h2>
        <div class="stats">
          <span class="score">{{ gameService.score() }} pts</span>
          <span class="progress">{{ currentIndex() + 1 }}/{{ questions.length }}</span>
        </div>
      </div>

      @if (!gameOver()) {
        <div class="question-card">
          <p class="question">{{ currentQuestion().question }}</p>

          @if (currentQuestion().audioText) {
            <button class="btn-listen" (click)="playAudio()">
              🔊 Слушай
            </button>
          }

          <div class="options">
            @for (option of currentQuestion().options; track $index) {
              <button
                class="option-btn"
                [class.correct]="showResult() && $index === currentQuestion().correctIndex"
                [class.wrong]="showResult() && selectedIndex() === $index && $index !== currentQuestion().correctIndex"
                [disabled]="showResult()"
                (click)="selectAnswer($index)"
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
              {{ isLastQuestion() ? 'Виж резултата' : 'Следващ въпрос →' }}
            </button>
          }
        </div>

        <div class="streak" [class.active]="gameService.streak() > 0">
          🔥 Streak: {{ gameService.streak() }}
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

      h2 {
        margin: 0;
        font-size: 1.25rem;
      }

      .stats {
        display: flex;
        gap: 0.75rem;

        .score {
          background: #4A90D9;
          color: white;
          padding: 0.375rem 0.75rem;
          border-radius: 1rem;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .progress {
          background: #E2E8F0;
          padding: 0.375rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.875rem;
        }
      }
    }

    .question-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);

      .question {
        font-size: 1.125rem;
        font-weight: 600;
        text-align: center;
        margin-bottom: 1rem;
      }
    }

    .btn-listen {
      display: block;
      margin: 0 auto 1rem;
      padding: 0.5rem 1rem;
      background: #EBF4FF;
      border: none;
      border-radius: 0.5rem;
      color: #4A90D9;
      font-weight: 600;
      cursor: pointer;

      &:hover {
        background: #D4E5FA;
      }
    }

    .options {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .option-btn {
      padding: 1rem;
      background: #F7FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;

      &:hover:not(:disabled) {
        border-color: #4A90D9;
        background: #EBF4FF;
      }

      &.correct {
        background: #C6F6D5;
        border-color: #48BB78;
      }

      &.wrong {
        background: #FED7D7;
        border-color: #F56565;
      }

      &:disabled {
        cursor: default;
      }
    }

    .feedback {
      text-align: center;
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 0.5rem;
      font-weight: 600;

      &.correct {
        background: #C6F6D5;
        color: #276749;
      }

      &:not(.correct) {
        background: #FED7D7;
        color: #C53030;
      }

      .correct-answer {
        display: block;
        margin-top: 0.5rem;
        font-weight: 400;
        font-size: 0.875rem;
      }
    }

    .streak {
      text-align: center;
      margin-top: 1rem;
      padding: 0.5rem;
      color: #A0AEC0;
      font-size: 0.875rem;

      &.active {
        color: #F5A623;
        font-weight: 600;
      }
    }

    .result {
      text-align: center;
      padding: 2rem;
      background: white;
      border-radius: 0.75rem;

      .trophy { font-size: 4rem; margin-bottom: 1rem; }
      h3 { margin-bottom: 0.5rem; }
      .final-score {
        font-size: 1.5rem;
        font-weight: 700;
        color: #4A90D9;
        margin-bottom: 1rem;
      }
      .stars {
        font-size: 2rem;
        margin-bottom: 1.5rem;
        span { color: #E2E8F0; &.filled { color: #F5A623; } }
      }
    }
  `]
})
export class BodyQuizComponent {
  questions = BODY_QUIZ_QUESTIONS;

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

  playAudio(): void {
    const audioText = this.currentQuestion().audioText;
    if (audioText) {
      this.tts.speak(audioText);
    }
  }

  selectAnswer(index: number): void {
    this.selectedIndex.set(index);
    this.showResult.set(true);
    this.gameService.answerQuestion(index === this.currentQuestion().correctIndex);

    if (index === this.currentQuestion().correctIndex) {
      const audioText = this.currentQuestion().audioText;
      if (audioText) {
        setTimeout(() => this.tts.speak(audioText), 500);
      }
    }
  }

  nextQuestion(): void {
    if (this.isLastQuestion()) {
      this.endGame();
    } else {
      this.currentIndex.update(i => i + 1);
      this.selectedIndex.set(-1);
      this.showResult.set(false);
    }
  }

  private endGame(): void {
    const result = this.gameService.finishGame('body', this.questions.length);
    this.finalStars.set(result.stars);
    this.gameOver.set(true);
  }

  restart(): void {
    this.currentIndex.set(0);
    this.selectedIndex.set(-1);
    this.showResult.set(false);
    this.gameOver.set(false);
    this.gameService.startGame();
  }
}
