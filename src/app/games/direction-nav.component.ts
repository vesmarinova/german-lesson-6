import { Component, signal } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { DIRECTION_STEPS } from '../data/games';

interface DirectionStep {
  instruction: string;
  correct: string;
}

@Component({
  selector: 'app-direction-nav',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Direction Navigator</h2>
        <div class="stats">
          <span class="score">{{ gameService.score() }} pts</span>
          <span class="progress">{{ currentStep() + 1 }}/{{ steps.length }}</span>
        </div>
      </div>

      @if (!gameOver()) {
        <div class="map-container">
          <div class="map">
            <div class="location start" [class.visited]="currentStep() > 0">Bahnhof</div>
            <div class="path" [class.active]="currentStep() >= 0"></div>
            <div class="location" [class.visited]="currentStep() > 1">Kirche</div>
            <div class="path" [class.active]="currentStep() >= 2"></div>
            <div class="location" [class.visited]="currentStep() > 2">Ampel</div>
            <div class="path" [class.active]="currentStep() >= 3"></div>
            <div class="location" [class.visited]="currentStep() > 3">Schwimmbad</div>
            <div class="path" [class.active]="currentStep() >= 4"></div>
            <div class="location end" [class.visited]="currentStep() >= 4">Krankenhaus</div>
          </div>
        </div>

        <div class="instruction-card">
          <button class="btn-listen" (click)="playInstruction()">
            🔊 {{ currentInstruction().instruction }}
          </button>

          <p class="prompt">Какво трябва да направиш?</p>

          <div class="options">
            <button class="option-btn" [class.correct]="showResult() && currentInstruction().correct === 'straight'" [class.wrong]="showResult() && selectedAction() === 'straight' && currentInstruction().correct !== 'straight'" [disabled]="showResult()" (click)="selectAction('straight')">
              ⬆️ Направо
            </button>
            <button class="option-btn" [class.correct]="showResult() && currentInstruction().correct === 'left'" [class.wrong]="showResult() && selectedAction() === 'left' && currentInstruction().correct !== 'left'" [disabled]="showResult()" (click)="selectAction('left')">
              ⬅️ Наляво
            </button>
            <button class="option-btn" [class.correct]="showResult() && currentInstruction().correct === 'right'" [class.wrong]="showResult() && selectedAction() === 'right' && currentInstruction().correct !== 'right'" [disabled]="showResult()" (click)="selectAction('right')">
              ➡️ Надясно
            </button>
            <button class="option-btn" [class.correct]="showResult() && currentInstruction().correct === 'cross'" [class.wrong]="showResult() && selectedAction() === 'cross' && currentInstruction().correct !== 'cross'" [disabled]="showResult()" (click)="selectAction('cross')">
              🚶 Пресечи
            </button>
            <button class="option-btn arrive" [class.correct]="showResult() && currentInstruction().correct === 'arrive'" [class.wrong]="showResult() && selectedAction() === 'arrive' && currentInstruction().correct !== 'arrive'" [disabled]="showResult()" (click)="selectAction('arrive')">
              🏥 Пристигнах!
            </button>
          </div>

          @if (showResult()) {
            <div class="feedback" [class.correct]="isCorrect()">
              {{ isCorrect() ? 'Правилно! ✓' : 'Грешка! ✗' }}
            </div>
            <button class="btn-primary" (click)="nextStep()">
              {{ isLastStep() ? 'Виж резултата' : 'Следваща стъпка →' }}
            </button>
          }
        </div>
      } @else {
        <div class="result">
          <div class="trophy">🏆</div>
          <h3>Стигна до болницата!</h3>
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
      margin-bottom: 1rem;

      h2 { margin: 0; font-size: 1.25rem; }

      .stats {
        display: flex;
        gap: 0.75rem;
        .score, .progress { padding: 0.375rem 0.75rem; border-radius: 1rem; font-size: 0.875rem; }
        .score { background: #4A90D9; color: white; font-weight: 600; }
        .progress { background: #E2E8F0; }
      }
    }

    .map-container {
      background: #E6FFFA;
      border-radius: 0.75rem;
      padding: 1rem;
      margin-bottom: 1rem;
    }

    .map {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.25rem;
    }

    .location {
      background: white;
      padding: 0.375rem 0.5rem;
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 600;
      border: 2px solid #E2E8F0;

      &.start { border-color: #4A90D9; }
      &.end { border-color: #48BB78; }
      &.visited { background: #C6F6D5; border-color: #48BB78; }
    }

    .path {
      width: 20px;
      height: 2px;
      background: #E2E8F0;

      &.active { background: #48BB78; }
    }

    .instruction-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    .btn-listen {
      display: block;
      width: 100%;
      padding: 1rem;
      background: #EBF4FF;
      border: 2px solid #4A90D9;
      border-radius: 0.5rem;
      color: #2D3748;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      margin-bottom: 1rem;

      &:hover { background: #D4E5FA; }
    }

    .prompt {
      text-align: center;
      color: #718096;
      margin-bottom: 0.75rem;
    }

    .options {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
    }

    .option-btn {
      padding: 0.75rem;
      background: #F7FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      cursor: pointer;
      transition: all 0.2s;

      &:hover:not(:disabled) { border-color: #4A90D9; background: #EBF4FF; }
      &.correct { background: #C6F6D5; border-color: #48BB78; }
      &.wrong { background: #FED7D7; border-color: #F56565; }
      &:disabled { cursor: default; }
      &.arrive { grid-column: 1 / -1; background: #FFFBEB; border-color: #F5A623; }
    }

    .feedback {
      text-align: center;
      padding: 0.75rem;
      margin: 1rem 0;
      border-radius: 0.5rem;
      font-weight: 600;

      &.correct { background: #C6F6D5; color: #276749; }
      &:not(.correct) { background: #FED7D7; color: #C53030; }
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
export class DirectionNavComponent {
  steps = DIRECTION_STEPS;

  currentStep = signal(0);
  selectedAction = signal('');
  showResult = signal(false);
  gameOver = signal(false);
  finalStars = signal(0);

  constructor(
    public gameService: GameService,
    private tts: TtsService
  ) {
    this.gameService.startGame();
  }

  currentInstruction(): DirectionStep {
    return this.steps[this.currentStep()];
  }

  isCorrect(): boolean {
    return this.selectedAction() === this.currentInstruction().correct;
  }

  isLastStep(): boolean {
    return this.currentStep() === this.steps.length - 1;
  }

  playInstruction(): void {
    this.tts.speak(this.currentInstruction().instruction, 0.85);
  }

  selectAction(action: string): void {
    this.selectedAction.set(action);
    this.showResult.set(true);
    this.gameService.answerQuestion(action === this.currentInstruction().correct);
  }

  nextStep(): void {
    if (this.isLastStep()) {
      const result = this.gameService.finishGame('directions', this.steps.length);
      this.finalStars.set(result.stars);
      this.gameOver.set(true);
    } else {
      this.currentStep.update(s => s + 1);
      this.selectedAction.set('');
      this.showResult.set(false);
    }
  }

  restart(): void {
    this.currentStep.set(0);
    this.selectedAction.set('');
    this.showResult.set(false);
    this.gameOver.set(false);
    this.gameService.startGame();
  }
}
