import { Component, Input } from '@angular/core';
import { Product } from '../../../../shared/models/product.model';

@Component({
  selector: 'app-recent-alerts',
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Stock Alerts</mat-card-title>
        <mat-card-subtitle>Products requiring attention</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <div *ngIf="!alertProducts.length" class="no-alerts">
          <mat-icon color="primary">check_circle</mat-icon>
          <p>All products are well stocked!</p>
        </div>
        
        <div *ngIf="alertProducts.length" class="alerts-list">
          <div *ngFor="let product of alertProducts" 
               class="alert-item"
               [class.out-of-stock]="product.quantity === 0"
               [class.low-stock]="product.quantity > 0 && product.quantity < 10">
            <div class="alert-info">
              <h4>{{ product.name }}</h4>
              <p>SKU: {{ product.sku }}</p>
            </div>
            <div class="alert-status">
              <mat-chip-set>
                <mat-chip *ngIf="product.quantity === 0" color="warn" selected>
                  <mat-icon matChipAvatar>error</mat-icon>
                  Out of Stock
                </mat-chip>
                <mat-chip *ngIf="product.quantity > 0 && product.quantity < 10" color="accent" selected>
                  <mat-icon matChipAvatar>warning</mat-icon>
                  Low Stock ({{ product.quantity }})
                </mat-chip>
              </mat-chip-set>
            </div>
          </div>
        </div>
        
        <div *ngIf="alertProducts.length" class="view-all">
          <button mat-button color="primary" routerLink="/products" 
                  [queryParams]="{stockStatus: 'low'}">
            View All Alerts
            <mat-icon>arrow_forward</mat-icon>
          </button>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .no-alerts {
      text-align: center;
      padding: 32px;
      color: #666;
    }
    
    .no-alerts mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
    
    .alerts-list {
      max-height: 300px;
      overflow-y: auto;
    }
    
    .alert-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #eee;
    }
    
    .alert-item:last-child {
      border-bottom: none;
    }
    
    .alert-info h4 {
      margin: 0 0 4px 0;
      font-size: 1rem;
      font-weight: 500;
    }
    
    .alert-info p {
      margin: 0;
      font-size: 0.875rem;
      color: #666;
    }
    
    .view-all {
      margin-top: 16px;
      text-align: center;
    }
    
    .view-all button {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  `]
})
export class RecentAlertsComponent {
  @Input() products: Product[] | null = [];

  get alertProducts(): Product[] {
    if (!this.products) return [];
    return this.products
      .filter(p => p.quantity === 0 || (p.quantity > 0 && p.quantity < 10))
      .slice(0, 5);
  }
}