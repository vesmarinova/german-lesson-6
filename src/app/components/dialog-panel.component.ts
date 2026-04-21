import { Component, input } from '@angular/core';
import { DialogLine } from '../data/vocabulary';
import { TtsService, VoiceGender } from '../services/tts.service';
import { CopyButtonComponent } from './copy-button.component';

@Component({
  selector: 'app-dialog-panel',
  standalone: true,
  imports: [CopyButtonComponent],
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
        <button class="btn-speak-dialog" (click)="speakFullDialog()" [disabled]="tts.speaking()">
          {{ tts.speaking() ? '🔊 ...' : '🔊 Слушай диалога' }}
        </button>
        <app-copy-button [text]="allGermanText()" />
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
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .btn-speak-dialog {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(74, 144, 217, 0.1);
      color: #4A90D9;
      border: none;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;

      &:hover:not(:disabled) {
        background: rgba(74, 144, 217, 0.2);
      }

      &:disabled {
        opacity: 0.7;
        cursor: wait;
      }
    }
  `]
})
export class DialogPanelComponent {
  title = input<string>();
  lines = input.required<DialogLine[]>();
  highlightSpeaker = input<string>();

  // Map speakers to voice genders for distinct voices
  private speakerGenders: Record<string, VoiceGender> = {
    'erik': 'male',
    'junge': 'male',
    'tobias': 'male',
    'marion': 'female',
    'zauberplan': 'female',
  };

  constructor(public tts: TtsService) {}

  getSpeakerClass(speaker: string): string {
    return speaker.toLowerCase().replace(/\s/g, '');
  }

  private getGenderForSpeaker(speaker: string): VoiceGender {
    const key = speaker.toLowerCase();
    return this.speakerGenders[key] || 'female';
  }

  speakLine(line: DialogLine): void {
    const gender = this.getGenderForSpeaker(line.speaker);
    this.tts.speak(line.german, 0.9, gender);
  }

  speakFullDialog(): void {
    const dialogLines = this.lines().map(line => ({
      text: line.german,
      gender: this.getGenderForSpeaker(line.speaker)
    }));
    this.tts.speakDialog(dialogLines);
  }

  allGermanText(): string {
    return this.lines().map(l => `${l.speaker}: ${l.german}`).join('\n');
  }
}
