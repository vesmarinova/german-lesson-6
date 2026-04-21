import { Component, signal } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { LISTEN_QUESTIONS, ListenQuestion, ListenOption } from '../data/games';

@Component({
  selector: 'app-listen-challenge',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Listening Challenge</h2>
        <div class="stats">
          <span class="score">{{ gameService.score() }} pts</span>
          <span class="progress">{{ currentIndex() + 1 }}/{{ questions.length }}</span>
        </div>
      </div>

      @if (!gameOver()) {
        <div class="question-card">
          <p class="instruction">Натисни бутона, слушай и избери правилния отговор:</p>

          <button class="btn-listen" (click)="playAudio()" [disabled]="tts.speaking()">
            {{ tts.speaking() ? '🔊 ...' : '🔊 Слушай' }}
          </button>

          <p class="question">{{ currentQuestion().question }}</p>

          <div class="options">
            @for (option of currentQuestion().options; track $index) {
              <button
                class="option-btn"
                [class.correct]="showResult() && $index === currentQuestion().correctIndex"
                [class.wrong]="showResult() && selectedIndex() === $index && $index !== currentQuestion().correctIndex"
                [disabled]="showResult()"
                (click)="selectAnswer($index, option)"
              >
                <span class="german-text">{{ option.german }}</span>
                <span class="bulgarian-text">{{ option.bulgarian }}</span>
              </button>
            }
          </div>

          @if (showResult()) {
            <div class="feedback" [class.correct]="isCorrect()">
              {{ isCorrect() ? 'Правилно! ✓' : 'Грешка! ✗' }}
              <span class="audio-text">🔊 {{ currentQuestion().audioText }}</span>
            </div>
            <button class="btn-primary" (click)="nextQuestion()">
              {{ isLastQuestion() ? 'Виж резултата' : 'Следващ →' }}
            </button>
          }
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
        text-align: center;
        margin-bottom: 1rem;
      }

      .question {
        font-size: 1.125rem;
        font-weight: 600;
        text-align: center;
        margin-bottom: 1rem;
      }
    }

    .btn-listen {
      display: block;
      width: 100%;
      padding: 1.5rem;
      margin-bottom: 1rem;
      background: linear-gradient(135deg, #4A90D9 0%, #3A7BC8 100%);
      border: none;
      border-radius: 0.75rem;
      color: white;
      font-size: 1.25rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;

      &:hover:not(:disabled) {
        transform: scale(1.02);
      }

      &:disabled {
        opacity: 0.8;
        cursor: wait;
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
      cursor: pointer;
      transition: all 0.2s;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;

      .german-text {
        font-size: 1rem;
        font-weight: 600;
        color: #2D3748;
      }

      .bulgarian-text {
        font-size: 0.875rem;
        color: #718096;
      }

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

      .audio-text {
        display: block;
        margin-top: 0.5rem;
        font-style: italic;
        font-weight: 500;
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
export class ListenChallengeComponent {
  questions = LISTEN_QUESTIONS;

  currentIndex = signal(0);
  selectedIndex = signal(-1);
  showResult = signal(false);
  gameOver = signal(false);
  finalStars = signal(0);

  constructor(
    public gameService: GameService,
    public tts: TtsService
  ) {
    this.gameService.startGame();
  }

  currentQuestion(): ListenQuestion {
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
      this.tts.speak(audioText, 0.8);
    }
  }

  selectAnswer(index: number, option: ListenOption): void {
    this.selectedIndex.set(index);
    this.showResult.set(true);
    this.gameService.answerQuestion(index === this.currentQuestion().correctIndex);

    // Speak the correct answer after a short delay
    setTimeout(() => {
      this.tts.speak(this.currentQuestion().audioText);
    }, 500);
  }

  nextQuestion(): void {
    if (this.isLastQuestion()) {
      const result = this.gameService.finishGame('listen', this.questions.length);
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
