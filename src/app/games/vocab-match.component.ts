import { Component, signal, computed } from '@angular/core';
import { GameService } from '../services/game.service';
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
        <p class="instruction">Избери немска дума и нейния превод</p>

        <div class="match-container">
          <div class="column german">
            @for (item of germanItems(); track item.id) {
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

          <div class="column bulgarian">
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
          {{ matchedCount() }} / {{ totalPairs }} matched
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
      }

      .score {
        background: #4A90D9;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 1rem;
        font-weight: 600;
      }
    }

    .instruction {
      text-align: center;
      color: #718096;
      margin-bottom: 1.5rem;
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

    .match-btn {
      padding: 0.875rem 1rem;
      background: white;
      border: 2px solid #E2E8F0;
      border-radius: 0.5rem;
      font-size: 0.875rem;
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

    .german .match-btn {
      font-weight: 600;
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

  constructor(public gameService: GameService) {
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

  selectItem(item: MatchItem): void {
    if (item.matched) return;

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
