import { Component, input } from '@angular/core';

@Component({
  selector: 'app-grammar-box',
  standalone: true,
  template: `
    <div class="grammar-box">
      <h3>{{ title() }}</h3>
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    .grammar-box {
      background: linear-gradient(135deg, #EBF4FF 0%, #E6FFFA 100%);
      border-left: 4px solid #4A90D9;
      border-radius: 0 0.75rem 0.75rem 0;
      padding: 1.25rem;
      margin: 1.5rem 0;

      h3 {
        color: #2D3748;
        margin-bottom: 0.75rem;
        font-size: 1.125rem;
      }

      :host ::ng-deep {
        p {
          margin-bottom: 0.5rem;
          line-height: 1.6;

          &:last-child {
            margin-bottom: 0;
          }
        }

        strong {
          color: #4A90D9;
        }

        .example {
          background: white;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          margin-top: 0.75rem;
          font-style: italic;
        }

        ul, ol {
          padding-left: 1.25rem;
          margin: 0.5rem 0;

          li {
            margin-bottom: 0.25rem;
          }
        }
      }
    }
  `]
})
export class GrammarBoxComponent {
  title = input.required<string>();
}
