import { Component, output } from '@angular/core';
import { GameService } from '../services/game.service';

interface GameCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-spiele',
  standalone: true,
  template: `
    <div class="page">
      <h2>Spiele</h2>
      <p class="subtitle">Провери знанията си!</p>

      <div class="stats-bar">
        <div class="stat">
          <span class="label">Общо звезди:</span>
          <span class="value">{{ gameService.totalStars() }} / 15</span>
        </div>
      </div>

      <div class="games-grid">
        @for (game of games; track game.id) {
          <div class="game-card" (click)="selectGame.emit(game.id)">
            <span class="icon">{{ game.icon }}</span>
            <h3>{{ game.title }}</h3>
            <p>{{ game.description }}</p>
            @if (getGameStars(game.id) > 0) {
              <div class="stars">
                @for (star of [1,2,3]; track star) {
                  <span [class.filled]="star <= getGameStars(game.id)">★</span>
                }
              </div>
            }
          </div>
        }
      </div>

      <div class="legend">
        <h3>Как работят игрите:</h3>
        <ul>
          <li>10 въпроса на игра</li>
          <li>10 точки за правилен отговор</li>
          <li>Бонус точки за поредни верни отговори</li>
          <li>★ = 60+ точки, ★★ = 80+ точки, ★★★ = 95+ точки</li>
        </ul>
      </div>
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

    .stats-bar {
      display: flex;
      justify-content: center;
      margin-bottom: 1.5rem;

      .stat {
        background: linear-gradient(135deg, #F5A623 0%, #E09600 100%);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 2rem;
        font-weight: 600;

        .label {
          margin-right: 0.5rem;
        }
      }
    }

    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .game-card {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.12);
      }

      .icon {
        font-size: 2.5rem;
        display: block;
        margin-bottom: 0.75rem;
      }

      h3 {
        color: #2D3748;
        margin-bottom: 0.5rem;
        font-size: 1.125rem;
      }

      p {
        color: #718096;
        font-size: 0.875rem;
        margin: 0;
      }

      .stars {
        margin-top: 0.75rem;
        font-size: 1.25rem;

        span {
          color: #E2E8F0;

          &.filled {
            color: #F5A623;
          }
        }
      }
    }

    .legend {
      background: #F7FAFC;
      border-radius: 0.75rem;
      padding: 1.25rem;

      h3 {
        color: #4A5568;
        font-size: 1rem;
        margin-bottom: 0.75rem;
      }

      ul {
        margin: 0;
        padding-left: 1.25rem;
        color: #718096;
        font-size: 0.875rem;

        li {
          margin-bottom: 0.25rem;
        }
      }
    }
  `]
})
export class SpieleComponent {
  selectGame = output<string>();

  games: GameCard[] = [
    { id: 'vocab', title: 'Vocabulary Match', description: 'Свържи немската дума с превода', icon: '🎯' },
    { id: 'body', title: 'Body Parts Quiz', description: 'Познай частта на тялото', icon: '🦵' },
    { id: 'wollen', title: 'Wollen Fill-in', description: 'Попълни правилната форма', icon: '✍️' },
    { id: 'listen', title: 'Listening Challenge', description: 'Чуй и избери отговора', icon: '👂' },
    { id: 'directions', title: 'Direction Navigator', description: 'Следвай указанията', icon: '🗺️' },
  ];

  constructor(public gameService: GameService) {}

  getGameStars(gameId: string): number {
    const score = this.gameService.getGameScore(gameId);
    return score?.stars || 0;
  }
}
