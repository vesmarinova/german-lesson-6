import { Component, input, output } from '@angular/core';

export interface NavItem {
  id: string;
  label: string;
  icon?: string;
}

@Component({
  selector: 'app-nav',
  standalone: true,
  template: `
    <nav class="nav">
      <div class="nav-scroll">
        @for (item of items(); track item.id) {
          <button
            class="nav-btn"
            [class.active]="active() === item.id"
            (click)="navigate.emit(item.id)"
          >
            @if (item.icon) {
              <span class="icon">{{ item.icon }}</span>
            }
            <span class="label">{{ item.label }}</span>
          </button>
        }
      </div>
    </nav>
  `,
  styles: [`
    .nav {
      background: white;
      border-bottom: 1px solid #E2E8F0;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav-scroll {
      display: flex;
      gap: 0.25rem;
      padding: 0.5rem;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    .nav-btn {
      display: flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.5rem 0.875rem;
      background: transparent;
      border: none;
      border-radius: 0.5rem;
      color: #718096;
      font-size: 0.875rem;
      font-weight: 600;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.2s ease;
      min-height: 40px;

      &:hover {
        background: #F7FAFC;
        color: #4A90D9;
      }

      &.active {
        background: #4A90D9;
        color: white;
      }

      .icon {
        font-size: 1rem;
      }
    }
  `]
})
export class NavComponent {
  items = input.required<NavItem[]>();
  active = input.required<string>();
  navigate = output<string>();
}
