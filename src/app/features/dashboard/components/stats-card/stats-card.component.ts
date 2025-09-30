import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  template: `
    <mat-card class="stats-card" [class]="'stats-card-' + color">
      <mat-card-content>
        <div class="stats-content">
          <div class="stats-info">
            <h3 class="stats-title">{{ title }}</h3>
            <p class="stats-value">{{ value | number }}</p>
          </div>
          <div class="stats-icon">
            <mat-icon>{{ icon }}</mat-icon>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .stats-card {
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 120px;
    }
    
    .stats-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
    
    .stats-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;
    }
    
    .stats-info {
      flex: 1;
    }
    
    .stats-title {
      margin: 0 0 8px 0;
      font-size: 0.9rem;
      font-weight: 500;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .stats-value {
      margin: 0;
      font-size: 2rem;
      font-weight: 300;
      color: #333;
    }
    
    .stats-icon {
      opacity: 0.7;
    }
    
    .stats-icon mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
    }
    
    .stats-card-primary .stats-icon {
      color: #3f51b5;
    }
    
    .stats-card-accent .stats-icon {
      color: #ff4081;
    }
    
    .stats-card-warn .stats-icon {
      color: #f44336;
    }
    
    .stats-card-primary:hover {
      background-color: #f3f4f9;
    }
    
    .stats-card-accent:hover {
      background-color: #fef3f7;
    }
    
    .stats-card-warn:hover {
      background-color: #fef3f3;
    }
  `]
})
export class StatsCardComponent {
  @Input() title: string = '';
  @Input() value: number = 0;
  @Input() icon: string = '';
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary';
}