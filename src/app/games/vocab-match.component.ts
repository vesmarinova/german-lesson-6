import { Component, signal, computed } from '@angular/core';
import { GameService } from '../services/game.service';
import { TtsService } from '../services/tts.service';
import { VOCAB_MATCH_PAIRS } from '../data/games';

interface MatchItem {
  id: number;
  text: string;
  type: 'german' | 'bulgarian';
  matched: boolean;
  selected: boolean;
}

@Component({
  selector: 'app-vocab-match',
  standalone: true,
  template: `
    <div class="game">
      <div class="header">
        <h2>Vocabulary Match</h2>
        <div class="score">Точки: {{ gameService.score() }}</div>
      </div>

      @if (!gameOver()) {
        <p class="instruction">Избери немска дума и нейния превод. Кликни 🔊 за да чуеш думата.</p>

        <div class="match-container">
          <div class="column german">
            <div class="column-header">Немски</div>
            @for (item of germanItems(); track item.id) {
              <button
                class="match-btn german-btn"
                [class.selected]="item.selected"
                [class.matched]="item.matched"
                [disabled]="item.matched"
                (click)="selectItem(item)"
              >
                <span class="speak-icon" (click)="speakWord(item.text); $event.stopPropagation()">🔊</span>
                <span class="word-text">{{ item.text }}</span>
              </button>
            }
          </div>

          <div class="column bulgarian">
            <div class="column-header">Български</div>
            @for (item of bulgarianItems(); track item.id) {
              <button
                class="match-btn"
                [class.selected]="item.selected"
                [class.matched]="item.matched"
                [disabled]="item.matched"
                (click)="selectItem(item)"
              >
                {{ item.text }}
              </button>
            }
          </div>
        </div>

        <div class="progress">
          {{ matchedCount() }} / {{ totalPairs }} съвпадения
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
      max-width: 600px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;

      h2 {
        margin: 0;
        color: #2D3748;
        font-size: 1.25rem;
      }

      .score {
        background: #4A90D9;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 1rem;
        font-weight: 600;
        font-size: 0.875rem;
      }
    }

    .instruction {
      text-align: center;
      color: #718096;
      margin-bottom: 1rem;
      font-size: 0.875rem;
    }

    .match-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .column {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .column-header {
      text-align: center;
      font-weight: 600;
      color: #4A5568;
      font-size: 0.875rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #E2E8F0;
    }

    .match-btn {
      flex: 1;
      padding: 0.75rem 0.5rem;
      background: white;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;

      &:hover:not(:disabled) {
        border-color: #4A90D9;
      }

      &.selected {
        border-color: #4A90D9;
        background: #EBF4FF;
      }

      &.matched {
        background: #C6F6D5;
        border-color: #48BB78;
        cursor: default;
      }

      &:disabled {
        opacity: 0.7;
      }
    }

    .german-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-align: left;
      font-weight: 600;

      .speak-icon {
        font-size: 1rem;
        padding: 0.25rem;
        border-radius: 0.25rem;
        transition: background 0.2s;

        &:hover {
          background: rgba(74, 144, 217, 0.2);
        }
      }

      .word-text {
        flex: 1;
      }
    }

    .progress {
      text-align: center;
      margin-top: 1.5rem;
      color: #718096;
    }

    .result {
      text-align: center;
      padding: 2rem;

      .trophy {
        font-size: 4rem;
        margin-bottom: 1rem;
      }

      h3 {
        color: #2D3748;
        margin-bottom: 0.5rem;
      }

      .final-score {
        font-size: 1.5rem;
        font-weight: 700;
        color: #4A90D9;
        margin-bottom: 1rem;
      }

      .stars {
        font-size: 2rem;
        margin-bottom: 1.5rem;

        span {
          color: #E2E8F0;
          &.filled { color: #F5A623; }
        }
      }
    }
  `]
})
export class VocabMatchComponent {
  private pairs = VOCAB_MATCH_PAIRS.slice(0, 8);
  totalPairs = this.pairs.length;

  private items = signal<MatchItem[]>([]);
  private selectedItem = signal<MatchItem | null>(null);

  gameOver = signal(false);
  finalStars = signal(0);

  germanItems = computed(() =>
    this.items().filter(i => i.type === 'german')
  );

  bulgarianItems = computed(() =>
    this.items().filter(i => i.type === 'bulgarian')
  );

  matchedCount = computed(() =>
    this.items().filter(i => i.matched && i.type === 'german').length
  );

  constructor(
    public gameService: GameService,
    private tts: TtsService
  ) {
    this.initGame();
  }

  private initGame(): void {
    this.gameService.startGame();
    this.gameOver.set(false);

    const germanItems: MatchItem[] = this.pairs.map((p, i) => ({
      id: i,
      text: p.german,
      type: 'german' as const,
      matched: false,
      selected: false,
    }));

    const bulgarianItems: MatchItem[] = this.pairs.map((p, i) => ({
      id: i,
      text: p.bulgarian,
      type: 'bulgarian' as const,
      matched: false,
      selected: false,
    }));

    this.items.set([
      ...this.shuffle(germanItems),
      ...this.shuffle(bulgarianItems),
    ]);
  }

  speakWord(text: string): void {
    this.tts.speak(text);
  }

  selectItem(item: MatchItem): void {
    if (item.matched) return;

    // Speak German word when selected
    if (item.type === 'german') {
      this.tts.speak(item.text);
    }

    const selected = this.selectedItem();

    if (!selected) {
      this.updateItem(item.id, item.type, { selected: true });
      this.selectedItem.set(item);
      return;
    }

    if (selected.type === item.type) {
      this.updateItem(selected.id, selected.type, { selected: false });
      this.updateItem(item.id, item.type, { selected: true });
      this.selectedItem.set(item);
      return;
    }

    if (selected.id === item.id) {
      this.updateItem(selected.id, selected.type, { matched: true, selected: false });
      this.updateItem(item.id, item.type, { matched: true, selected: false });
      this.gameService.answerQuestion(true);
      this.selectedItem.set(null);

      // Speak the matched German word
      const germanText = selected.type === 'german' ? selected.text : item.text;
      setTimeout(() => this.tts.speak(germanText), 300);

      if (this.matchedCount() === this.totalPairs) {
        this.endGame();
      }
    } else {
      this.updateItem(selected.id, selected.type, { selected: false });
      this.gameService.answerQuestion(false);
      this.selectedItem.set(null);
    }
  }

  private updateItem(id: number, type: string, updates: Partial<MatchItem>): void {
    this.items.update(items =>
      items.map(i =>
        i.id === id && i.type === type ? { ...i, ...updates } : i
      )
    );
  }

  private endGame(): void {
    const result = this.gameService.finishGame('vocab', this.totalPairs);
    this.finalStars.set(result.stars);
    this.gameOver.set(true);
  }

  restart(): void {
    this.initGame();
  }

  private shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
