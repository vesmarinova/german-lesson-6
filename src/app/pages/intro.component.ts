import { Component, output } from '@angular/core';

@Component({
  selector: 'app-intro',
  standalone: true,
  template: `
    <div class="intro">
      <div class="hero">
        <h1>Lektion 6</h1>
        <h2>Wie geht's dir?</h2>
        <p class="subtitle">Как си?</p>
      </div>

      <div class="card goals">
        <h3>В този урок ще научим:</h3>
        <ul>
          <li class="clickable" (click)="goTo.emit('orte')">
            <span class="icon">🏥</span>
            <span>Места за здраве <em>(Arzt, Zahnarzt, Krankenhaus)</em></span>
            <span class="arrow">→</span>
          </li>
          <li class="clickable" (click)="goTo.emit('koerper')">
            <span class="icon">🦵</span>
            <span>Части на тялото <em>(Körperteile)</em></span>
            <span class="arrow">→</span>
          </li>
          <li class="clickable" (click)="goTo.emit('dialog')">
            <span class="icon">🤒</span>
            <span>Как да кажем какво ни боли</span>
            <span class="arrow">→</span>
          </li>
          <li class="clickable" (click)="goTo.emit('wollen')">
            <span class="icon">🗣️</span>
            <span>Глагола <strong>wollen</strong> (искам)</span>
            <span class="arrow">→</span>
          </li>
          <li class="clickable" (click)="goTo.emit('weg')">
            <span class="icon">🗺️</span>
            <span>Указания за път <em>(Wegbeschreibung)</em></span>
            <span class="arrow">→</span>
          </li>
        </ul>
      </div>

      <button class="btn-start" (click)="start.emit()">
        Да започнем! Los geht's!
        <span class="arrow">→</span>
      </button>

      <p class="tip">Кликни на всяка немска дума, за да я чуеш!</p>
    </div>
  `,
  styles: [`
    .intro {
      min-height: 80vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
      text-align: center;
    }

    .hero {
      margin-bottom: 2rem;

      h1 {
        font-size: 3rem;
        color: #4A90D9;
        margin-bottom: 0.5rem;
      }

      h2 {
        font-size: 2rem;
        color: #2D3748;
        margin-bottom: 0.5rem;
      }

      .subtitle {
        color: #718096;
        font-size: 1.125rem;
      }
    }

    .goals {
      background: white;
      border-radius: 1rem;
      padding: 1.5rem;
      max-width: 500px;
      width: 100%;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      text-align: left;
      margin-bottom: 2rem;

      h3 {
        text-align: center;
        margin-bottom: 1rem;
        color: #2D3748;
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem;
        border-bottom: 1px solid #E2E8F0;
        border-radius: 0.5rem;

        &:last-child {
          border-bottom: none;
        }

        .icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        span:nth-child(2) {
          flex: 1;
        }

        em {
          color: #718096;
          font-size: 0.875rem;
        }

        strong {
          color: #4A90D9;
        }

        .arrow {
          color: #CBD5E0;
          font-size: 1.25rem;
          transition: transform 0.2s, color 0.2s;
        }

        &.clickable {
          cursor: pointer;
          transition: background 0.2s;

          &:hover {
            background: #EBF4FF;

            .arrow {
              color: #4A90D9;
              transform: translateX(4px);
            }
          }
        }
      }
    }

    .btn-start {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #4A90D9 0%, #3A7BC8 100%);
      color: white;
      border: none;
      border-radius: 0.75rem;
      font-size: 1.25rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(74, 144, 217, 0.3);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(74, 144, 217, 0.4);
      }

      .arrow {
        font-size: 1.5rem;
      }
    }

    .tip {
      margin-top: 2rem;
      color: #718096;
      font-size: 0.875rem;
      font-style: italic;
    }
  `]
})
export class IntroComponent {
  start = output<void>();
  goTo = output<string>();
}
