import { Component, signal, inject } from '@angular/core';
import { NavComponent, NavItem } from './components/nav.component';
import { IntroComponent } from './pages/intro.component';
import { OrteComponent } from './pages/orte.component';
import { KoerperComponent } from './pages/koerper.component';
import { DialogComponent } from './pages/dialog.component';
import { LiedComponent } from './pages/lied.component';
import { WollenComponent } from './pages/wollen.component';
import { WegComponent } from './pages/weg.component';
import { SpieleComponent } from './pages/spiele.component';
import { VocabMatchComponent } from './games/vocab-match.component';
import { BodyQuizComponent } from './games/body-quiz.component';
import { WollenFillComponent } from './games/wollen-fill.component';
import { ListenChallengeComponent } from './games/listen-challenge.component';
import { DirectionNavComponent } from './games/direction-nav.component';
import { TtsService } from './services/tts.service';

type Section = 'intro' | 'orte' | 'koerper' | 'dialog' | 'lied' | 'wollen' | 'weg' | 'spiele';
type Game = 'vocab' | 'body' | 'wollen-game' | 'listen' | 'directions' | null;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavComponent,
    IntroComponent,
    OrteComponent,
    KoerperComponent,
    DialogComponent,
    LiedComponent,
    WollenComponent,
    WegComponent,
    SpieleComponent,
    VocabMatchComponent,
    BodyQuizComponent,
    WollenFillComponent,
    ListenChallengeComponent,
    DirectionNavComponent,
  ],
  template: `
    <div class="app">
      <header>
        <h1>Lektion 6: Wie geht's dir?</h1>
      </header>

      @if (currentSection() !== 'intro') {
        <app-nav
          [items]="navItems"
          [active]="currentSection()"
          (navigate)="navigateTo($event)"
        />
      }

      <main>
        @if (currentGame()) {
          <div class="game-wrapper">
            <button class="btn-back" (click)="closeGame()">← Назад към игрите</button>
            @switch (currentGame()) {
              @case ('vocab') { <app-vocab-match /> }
              @case ('body') { <app-body-quiz /> }
              @case ('wollen-game') { <app-wollen-fill /> }
              @case ('listen') { <app-listen-challenge /> }
              @case ('directions') { <app-direction-nav /> }
            }
          </div>
        } @else {
          @switch (currentSection()) {
            @case ('intro') {
              <app-intro (start)="navigateTo('orte')" (goTo)="navigateTo($event)" />
            }
            @case ('orte') {
              <app-orte (next)="navigateTo('koerper')" />
            }
            @case ('koerper') {
              <app-koerper (next)="navigateTo('dialog')" />
            }
            @case ('dialog') {
              <app-dialog (next)="navigateTo('lied')" />
            }
            @case ('lied') {
              <app-lied (next)="navigateTo('wollen')" />
            }
            @case ('wollen') {
              <app-wollen (next)="navigateTo('weg')" />
            }
            @case ('weg') {
              <app-weg (next)="navigateTo('spiele')" />
            }
            @case ('spiele') {
              <app-spiele (selectGame)="openGame($event)" />
            }
          }
        }
      </main>

      <footer>
        <p>Lektion 6: Wie geht's dir? | Made for German learners</p>
      </footer>
    </div>
  `,
  styles: [`
    .app {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    header {
      background: linear-gradient(135deg, #4A90D9 0%, #3A7BC8 100%);
      color: white;
      padding: 1rem;
      text-align: center;

      h1 {
        margin: 0;
        font-size: 1.25rem;

        @media (min-width: 768px) {
          font-size: 1.5rem;
        }
      }
    }

    main {
      flex: 1;
      padding-bottom: 2rem;
    }

    .game-wrapper {
      max-width: 600px;
      margin: 0 auto;
    }

    .btn-back {
      display: block;
      margin: 1rem;
      padding: 0.5rem 1rem;
      background: transparent;
      border: none;
      color: #4A90D9;
      font-weight: 600;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }

    footer {
      background: #2D3748;
      color: #A0AEC0;
      padding: 1rem;
      text-align: center;
      font-size: 0.875rem;

      p {
        margin: 0;
      }
    }
  `]
})
export class App {
  private tts = inject(TtsService);

  currentSection = signal<Section>('intro');
  currentGame = signal<Game>(null);

  navItems: NavItem[] = [
    { id: 'intro', label: 'Start' },
    { id: 'orte', label: 'Orte' },
    { id: 'koerper', label: 'Körper' },
    { id: 'dialog', label: 'Dialog' },
    { id: 'lied', label: 'Lied' },
    { id: 'wollen', label: 'Wollen' },
    { id: 'weg', label: 'Weg' },
    { id: 'spiele', label: 'Spiele' },
  ];

  navigateTo(section: string): void {
    this.tts.stop(); // Stop any playing audio when navigating
    this.currentSection.set(section as Section);
    this.currentGame.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openGame(gameId: string): void {
    this.tts.stop(); // Stop any playing audio
    const gameMap: Record<string, Game> = {
      'vocab': 'vocab',
      'body': 'body',
      'wollen': 'wollen-game',
      'listen': 'listen',
      'directions': 'directions',
    };
    this.currentGame.set(gameMap[gameId] || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeGame(): void {
    this.tts.stop(); // Stop any playing audio
    this.currentGame.set(null);
  }
}
