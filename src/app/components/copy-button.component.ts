import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-copy-button',
  standalone: true,
  template: `
    <button
      class="copy-btn"
      [class.copied]="copied()"
      (click)="copyText()"
      [attr.aria-label]="'Копирай текста'"
    >
      {{ copied() ? '✓ Копирано' : '📋 Копирай' }}
    </button>
  `,
  styles: [`
    .copy-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.5rem 0.875rem;
      background: #F7FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 0.375rem;
      color: #4A5568;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;

      &:hover {
        background: #EDF2F7;
        border-color: #CBD5E0;
      }

      &.copied {
        background: #C6F6D5;
        border-color: #48BB78;
        color: #276749;
      }
    }
  `]
})
export class CopyButtonComponent {
  text = input.required<string>();
  copied = signal(false);

  async copyText(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.text());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = this.text();
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    }
  }
}
