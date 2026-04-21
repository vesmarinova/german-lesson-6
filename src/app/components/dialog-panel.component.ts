import { Component, input } from '@angular/core';
import { DialogLine } from '../data/vocabulary';
import { TtsService } from '../services/tts.service';
import { SpeakButtonComponent } from './speak-button.component';

@Component({
  selector: 'app-dialog-panel',
  standalone: true,
  imports: [SpeakButtonComponent],
  template: `
    <div class="dialog-panel">
      @if (title()) {
        <h3>{{ title() }}</h3>
      }
      <div class="dialog-lines">
        @for (line of lines(); track $index) {
          <div class="line" [class.highlight]="highlightSpeaker() === line.speaker" (click)="speakLine(line)">
            <span class="speaker" [class]="getSpeakerClass(line.speaker)">{{ line.speaker }}:</span>
            <div class="content">
              <p class="german">{{ line.german }}</p>
              @if (line.bulgarian) {
                <p class="bulgarian">{{ line.bulgarian }}</p>
              }
            </div>
          </div>
        }
      </div>
      <div class="controls">
        <app-speak-button [text]="allGermanText()" [showLabel]="true" />
      </div>
    </div>
  `,
  styles: [`
    .dialog-panel {
      background: white;
      border-radius: 0.75rem;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);

      h3 {
        margin-bottom: 1rem;
        color: #2D3748;
      }
    }

    .dialog-lines {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .line {
      display: flex;
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: 0.5rem;
      cursor: pointer;
      transition: background 0.2s ease;

      &:hover {
        background: #F7FAFC;
      }

      &.highlight {
        background: #EBF4FF;
      }
    }

    .speaker {
      font-weight: 700;
      min-width: 80px;
      flex-shrink: 0;

      &.erik { color: #4299E1; }
      &.marion { color: #ED64A6; }
      &.junge, &.tobias { color: #48BB78; }
      &.zauberplan { color: #9F7AEA; }
    }

    .content {
      flex: 1;
    }

    .german {
      color: #2D3748;
      font-weight: 500;
      margin-bottom: 0.25rem;
    }

    .bulgarian {
      color: #718096;
      font-size: 0.875rem;
      font-style: italic;
      margin: 0;
    }

    .controls {
      margin-top: 1rem;
      display: flex;
      justify-content: center;
    }
  `]
})
export class DialogPanelComponent {
  title = input<string>();
  lines = input.required<DialogLine[]>();
  highlightSpeaker = input<string>();

  constructor(private tts: TtsService) {}

  getSpeakerClass(speaker: string): string {
    return speaker.toLowerCase().replace(/\s/g, '');
  }

  speakLine(line: DialogLine): void {
    this.tts.speak(line.german);
  }

  allGermanText(): string {
    return this.lines().map(l => l.german).join('. ');
  }
}
