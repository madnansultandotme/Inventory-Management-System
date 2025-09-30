import { Component } from '@angular/core';

@Component({
  selector: 'app-reports',
  template: `
    <div class="reports-container">
      <div class="reports-header">
        <h1>Reports & Analytics</h1>
        <p>Generate comprehensive reports to analyze your business performance</p>
      </div>

      <div class="reports-grid">
        <mat-card class="report-card" routerLink="/reports/sales">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>trending_up</mat-icon>
              Sales Report
            </mat-card-title>
            <mat-card-subtitle>Analyze sales performance and revenue trends</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>View detailed sales data including product performance, revenue analysis, and sales trends over time.</p>
            <div class="report-features">
              <span class="feature-tag">Revenue Analysis</span>
              <span class="feature-tag">Product Performance</span>
              <span class="feature-tag">CSV Export</span>
            </div>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary">
              View Report
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card>

        <mat-card class="report-card" routerLink="/reports/inventory">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>inventory</mat-icon>
              Inventory Report
            </mat-card-title>
            <mat-card-subtitle>Monitor stock levels and inventory valuation</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Track inventory levels, identify slow-moving items, and analyze inventory turnover rates.</p>
            <div class="report-features">
              <span class="feature-tag">Stock Levels</span>
              <span class="feature-tag">Valuation</span>
              <span class="feature-tag">Turnover Analysis</span>
            </div>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary">
              View Report
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card>

        <mat-card class="report-card" routerLink="/reports/suppliers">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>business</mat-icon>
              Supplier Report
            </mat-card-title>
            <mat-card-subtitle>Evaluate supplier performance and relationships</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Analyze supplier performance, delivery times, and purchase volumes to optimize your supply chain.</p>
            <div class="report-features">
              <span class="feature-tag">Performance Metrics</span>
              <span class="feature-tag">Delivery Analysis</span>
              <span class="feature-tag">Purchase Volume</span>
            </div>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary">
              View Report
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card>

        <mat-card class="report-card" routerLink="/reports/purchase-orders">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>shopping_basket</mat-icon>
              Purchase Order Report
            </mat-card-title>
            <mat-card-subtitle>Track purchase orders and procurement analytics</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p>Monitor purchase order status, analyze procurement costs, and track delivery performance.</p>
            <div class="report-features">
              <span class="feature-tag">Order Tracking</span>
              <span class="feature-tag">Cost Analysis</span>
              <span class="feature-tag">Delivery Metrics</span>
            </div>
          </mat-card-content>
          <mat-card-actions>
            <button mat-button color="primary">
              View Report
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <mat-card class="quick-stats-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>dashboard</mat-icon>
            Quick Statistics
          </mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">{{ totalProducts | number }}</div>
              <div class="stat-label">Total Products</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ totalSuppliers | number }}</div>
              <div class="stat-label">Active Suppliers</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ pendingOrders | number }}</div>
              <div class="stat-label">Pending Orders</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ totalRevenue | currency }}</div>
              <div class="stat-label">Total Revenue</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .reports-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .reports-header {
      margin-bottom: 32px;
    }

    .reports-header h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 300;
    }

    .reports-header p {
      margin: 0;
      color: #666;
      font-size: 1.1rem;
    }

    .reports-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .report-card {
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .report-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    }

    .report-card mat-card-header mat-card-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.25rem;
    }

    .report-card mat-card-content {
      flex: 1;
    }

    .report-card mat-card-content p {
      margin-bottom: 16px;
      line-height: 1.6;
      color: #666;
    }

    .report-features {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .feature-tag {
      background-color: #e3f2fd;
      color: #1976d2;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .report-card mat-card-actions {
      padding: 16px;
      margin: 0;
    }

    .report-card mat-card-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .quick-stats-card {
      margin-top: 32px;
    }

    .quick-stats-card mat-card-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 24px;
      margin-top: 16px;
    }

    .stat-item {
      text-align: center;
      padding: 16px;
      background-color: #f8f9fa;
      border-radius: 8px;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 300;
      color: #333;
      margin-bottom: 8px;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    @media (max-width: 768px) {
      .reports-container {
        padding: 16px;
      }

      .reports-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
    }
  `]
})
export class ReportsComponent {
  // Mock data - in a real app, this would come from a service
  totalProducts = 1247;
  totalSuppliers = 23;
  pendingOrders = 8;
  totalRevenue = 125430;
}