import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

import { AppState } from '../../../../store';
import { loadProducts } from '../../../../store/products/product.actions';
import { selectProducts, selectProductsLoading } from '../../../../store/products/product.selectors';
import { Product } from '../../../../shared/models/product.model';
import { DashboardStats } from '../../../../shared/models/report.model';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's what's happening with your inventory.</p>
      </div>
      
      <div class="stats-grid" *ngIf="stats$ | async as stats">
        <app-stats-card
          title="Total Products"
          [value]="stats.totalProducts"
          icon="inventory_2"
          color="primary"
          [routerLink]="['/products']">
        </app-stats-card>
        
        <app-stats-card
          title="Categories"
          [value]="stats.totalCategories"
          icon="category"
          color="accent"
          [routerLink]="['/categories']">
        </app-stats-card>
        
        <app-stats-card
          title="Suppliers"
          [value]="stats.totalSuppliers"
          icon="business"
          color="primary"
          [routerLink]="['/suppliers']">
        </app-stats-card>
        
        <app-stats-card
          title="Pending Orders"
          [value]="stats.pendingOrders"
          icon="shopping_basket"
          color="accent"
          [routerLink]="['/purchase-orders']"
          [queryParams]="{status: 'sent'}">
        </app-stats-card>
        
        <app-stats-card
          title="Low Stock"
          [value]="stats.lowStockCount"
          icon="warning"
          color="warn"
          [routerLink]="['/products']"
          [queryParams]="{stockStatus: 'low'}">
        </app-stats-card>
        
        <app-stats-card
          title="Out of Stock"
          [value]="stats.outOfStockCount"
          icon="error"
          color="warn"
          [routerLink]="['/products']"
          [queryParams]="{stockStatus: 'out'}">
        </app-stats-card>
      </div>
      
      <div class="dashboard-content">
        <div class="quick-actions">
          <mat-card>
            <mat-card-header>
              <mat-card-title>Quick Actions</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="action-buttons">
                <button mat-raised-button color="primary" routerLink="/products/new">
                  <mat-icon>add</mat-icon>
                  Add Product
                </button>
                <button mat-raised-button color="accent" routerLink="/categories/new">
                  <mat-icon>add</mat-icon>
                  Add Category
                </button>
                <button mat-raised-button routerLink="/suppliers/new">
                  <mat-icon>business</mat-icon>
                  Add Supplier
                </button>
                <button mat-raised-button routerLink="/purchase-orders/new">
                  <mat-icon>shopping_basket</mat-icon>
                  Create Order
                </button>
                <button mat-raised-button routerLink="/reports">
                  <mat-icon>assessment</mat-icon>
                  View Reports
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
        
        <div class="recent-alerts">
          <app-recent-alerts [products]="products$ | async"></app-recent-alerts>
        </div>
      </div>
      
      <app-loading-spinner 
        *ngIf="loading$ | async" 
        message="Loading dashboard data...">
      </app-loading-spinner>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .dashboard-header {
      margin-bottom: 32px;
    }
    
    .dashboard-header h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 300;
    }
    
    .dashboard-header p {
      margin: 0;
      color: #666;
      font-size: 1.1rem;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }
    
    .dashboard-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    
    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .action-buttons button {
      justify-content: flex-start;
      gap: 8px;
    }
    
    @media (max-width: 768px) {
      .dashboard-container {
        padding: 16px;
      }
      
      .dashboard-content {
        grid-template-columns: 1fr;
      }
      
      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  stats$: Observable<DashboardStats>;

  constructor(private store: Store<AppState>) {
    this.products$ = this.store.select(selectProducts);
    this.loading$ = this.store.select(selectProductsLoading);
    
    this.stats$ = this.products$.pipe(
      map(products => this.calculateStats(products))
    );
  }

  ngOnInit(): void {
    this.store.dispatch(loadProducts({}));
  }

  private calculateStats(products: Product[]): DashboardStats {
    const categories = new Set(products.map(p => p.categoryId));
    const lowStock = products.filter(p => p.quantity > 0 && p.quantity < 10);
    const outOfStock = products.filter(p => p.quantity === 0);
    
    return {
      totalProducts: products.length,
      totalCategories: categories.size,
      totalSuppliers: 23, // Mock data - would come from supplier service
      pendingOrders: 8, // Mock data - would come from purchase order service
      lowStockCount: lowStock.length,
      outOfStockCount: outOfStock.length,
      totalRevenue: 0 // This would come from sales data
    };
  }
}