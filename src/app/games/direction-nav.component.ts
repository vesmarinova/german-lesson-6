import { Component, signal } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { DIRECTION_STEPS } from '../data/games';

interface DirectionStep {
  instruction: string;
  correct: string;
  bulgarian: string;
}

const STEPS_WITH_TRANSLATION: DirectionStep[] = [
  { instruction: 'Geh geradeaus bis zur Kirche.', correct: 'straight', bulgarian: 'Върви направо до църквата.' },
  { instruction: 'An der Ampel überquere die Straße.', correct: 'cross', bulgarian: 'На светофара пресечи улицата.' },
  { instruction: 'Geh nach rechts.', correct: 'right', bulgarian: 'Върви надясно.' },
  { instruction: 'Geh geradeaus bis zum Schwimmbad.', correct: 'straight', bulgarian: 'Върви направо до басейна.' },
  { instruction: 'Das Krankenhaus ist gegenüber dem Schwimmbad.', correct: 'arrive', bulgarian: 'Болницата е срещу басейна.' },
];

@Component({
  selector: 'app-direction-nav',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Навигатор</h2>
        <div class="stats">
          <span class="score">{{ gameService.score() }} pts</span>
          <span class="progress">{{ currentStep() + 1 }}/{{ steps.length }}</span>
        </div>
      </div>

      @if (!gameOver()) {
        <div class="scenario">
          <div class="scenario-header">
            <span class="emoji">🗺️</span>
            <span>Намираш се на гарата (Bahnhof).<br>Трябва да стигнеш до болницата (Krankenhaus).</span>
          </div>
        </div>

        <div class="visual-map">
          <div class="map-row">
            <div class="place" [class.current]="currentStep() === 0" [class.visited]="currentStep() > 0">
              🚂 Bahnhof
            </div>
            <div class="arrow" [class.done]="currentStep() > 0">→</div>
            <div class="place" [class.current]="currentStep() === 1" [class.visited]="currentStep() > 1">
              ⛪ Kirche
            </div>
            <div class="arrow" [class.done]="currentStep() > 1">→</div>
            <div class="place" [class.current]="currentStep() === 2" [class.visited]="currentStep() > 2">
              🚦 Ampel
            </div>
          </div>
          <div class="map-row">
            <div class="place goal" [class.current]="currentStep() >= 4" [class.visited]="gameOver()">
              🏥 Krankenhaus
            </div>
            <div class="arrow" [class.done]="currentStep() > 3">←</div>
            <div class="place" [class.current]="currentStep() === 4" [class.visited]="currentStep() > 3">
              🏊 Schwimmbad
            </div>
            <div class="arrow turn" [class.done]="currentStep() > 2">↓</div>
            <div class="empty"></div>
          </div>
        </div>

        <div class="instruction-card">
          <div class="instruction-text">
            <button class="btn-speak" (click)="playInstruction()">🔊</button>
            <div class="text-content">
              <p class="german">{{ currentInstruction().instruction }}</p>
              <p class="bulgarian">{{ currentInstruction().bulgarian }}</p>
            </div>
          </div>

          <p class="prompt">Какво трябва да направиш?</p>

          <div class="options">
            <button
              class="option-btn"
              [class.correct]="showResult() && currentInstruction().correct === 'straight'"
              [class.wrong]="showResult() && selectedAction() === 'straight' && currentInstruction().correct !== 'straight'"
              [disabled]="showResult()"
              (click)="selectAction('straight')"
            >
              <span class="icon">⬆️</span>
              <span class="label">Направо<br><small>geradeaus</small></span>
            </button>
            <button
              class="option-btn"
              [class.correct]="showResult() && currentInstruction().correct === 'left'"
              [class.wrong]="showResult() && selectedAction() === 'left' && currentInstruction().correct !== 'left'"
              [disabled]="showResult()"
              (click)="selectAction('left')"
            >
              <span class="icon">⬅️</span>
              <span class="label">Наляво<br><small>nach links</small></span>
            </button>
            <button
              class="option-btn"
              [class.correct]="showResult() && currentInstruction().correct === 'right'"
              [class.wrong]="showResult() && selectedAction() === 'right' && currentInstruction().correct !== 'right'"
              [disabled]="showResult()"
              (click)="selectAction('right')"
            >
              <span class="icon">➡️</span>
              <span class="label">Надясно<br><small>nach rechts</small></span>
            </button>
            <button
              class="option-btn"
              [class.correct]="showResult() && currentInstruction().correct === 'cross'"
              [class.wrong]="showResult() && selectedAction() === 'cross' && currentInstruction().correct !== 'cross'"
              [disabled]="showResult()"
              (click)="selectAction('cross')"
            >
              <span class="icon">🚶</span>
              <span class="label">Пресечи<br><small>überqueren</small></span>
            </button>
          </div>

          <button
            class="option-btn arrive-btn"
            [class.correct]="showResult() && currentInstruction().correct === 'arrive'"
            [class.wrong]="showResult() && selectedAction() === 'arrive' && currentInstruction().correct !== 'arrive'"
            [disabled]="showResult()"
            (click)="selectAction('arrive')"
          >
            <span class="icon">🏥</span>
            <span class="label">Пристигнах! <small>Angekommen!</small></span>
          </button>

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

    .scenario {
      background: #EBF4FF;
      border-radius: 0.75rem;
      padding: 1rem;
      margin-bottom: 1rem;

      .scenario-header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.9rem;
        color: #2D3748;

        .emoji { font-size: 1.5rem; }
      }
    }

    .visual-map {
      background: #F7FAFC;
      border-radius: 0.75rem;
      padding: 1rem;
      margin-bottom: 1rem;
    }

    .map-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
      margin-bottom: 0.5rem;

      &:last-child { margin-bottom: 0; }
    }

    .place {
      background: white;
      padding: 0.5rem 0.75rem;
      border-radius: 0.5rem;
      font-size: 0.75rem;
      font-weight: 600;
      border: 2px solid #E2E8F0;
      text-align: center;
      min-width: 80px;

      &.current {
        border-color: #4A90D9;
        background: #EBF4FF;
        animation: pulse 1s infinite;
      }

      &.visited {
        background: #C6F6D5;
        border-color: #48BB78;
      }

      &.goal {
        border-color: #F56565;
        background: #FFF5F5;
      }
    }

    .empty { min-width: 80px; }

    .arrow {
      font-size: 1.25rem;
      color: #CBD5E0;

      &.done { color: #48BB78; }
      &.turn { transform: rotate(0deg); }
    }

    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
      50% { box-shadow: 0 0 0 8px rgba(74, 144, 217, 0); }
    }

    .instruction-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    .instruction-text {
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      margin-bottom: 1rem;
      padding: 1rem;
      background: #FFFBEB;
      border: 2px solid #F5A623;
      border-radius: 0.5rem;

      .btn-speak {
        padding: 0.5rem;
        background: transparent;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        flex-shrink: 0;
      }

      .text-content {
        .german {
          font-size: 1rem;
          font-weight: 600;
          color: #2D3748;
          margin: 0 0 0.25rem;
        }

        .bulgarian {
          font-size: 0.875rem;
          color: #718096;
          margin: 0;
        }
      }
    }

    .prompt {
      text-align: center;
      color: #718096;
      margin-bottom: 0.75rem;
      font-size: 0.9rem;
    }

    .options {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .option-btn {
      padding: 0.75rem;
      background: #F7FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 0.5rem;

      .icon { font-size: 1.5rem; }
      .label {
        font-size: 0.875rem;
        text-align: left;
        small { color: #718096; font-size: 0.75rem; }
      }

      &:hover:not(:disabled) { border-color: #4A90D9; background: #EBF4FF; }
      &.correct { background: #C6F6D5; border-color: #48BB78; }
      &.wrong { background: #FED7D7; border-color: #F56565; }
      &:disabled { cursor: default; }
    }

    .arrive-btn {
      width: 100%;
      justify-content: center;
      background: #FFFBEB;
      border-color: #F5A623;

      .label { text-align: center; }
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
  steps = STEPS_WITH_TRANSLATION;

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

    // Speak the instruction after selecting
    setTimeout(() => this.tts.speak(this.currentInstruction().instruction, 0.85), 300);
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
