import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SupplierService } from '../../../../core/services/supplier.service';
import { Supplier } from '../../../../shared/models/supplier.model';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-supplier-detail',
  template: `
    <div class="supplier-detail-container" *ngIf="supplier">
      <div class="detail-header">
        <button mat-icon-button routerLink="/suppliers" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <div class="header-content">
          <div class="supplier-title">
            <h1>{{ supplier.name }}</h1>
            <mat-chip-set>
              <mat-chip [color]="supplier.status === 'active' ? 'primary' : 'warn'" selected>
                {{ supplier.status | titlecase }}
              </mat-chip>
            </mat-chip-set>
          </div>
          <p>{{ supplier.contactPerson }}</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary" [routerLink]="['/suppliers', supplier.id, 'edit']">
            <mat-icon>edit</mat-icon>
            Edit
          </button>
          <button mat-button color="warn" (click)="deleteSupplier()">
            <mat-icon>delete</mat-icon>
            Delete
          </button>
        </div>
      </div>

      <div class="detail-content">
        <div class="info-grid">
          <!-- Contact Information -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon>contact_mail</mat-icon>
                Contact Information
              </mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-item">
                <label>Email:</label>
                <span>{{ supplier.email }}</span>
              </div>
              <div class="info-item">
                <label>Phone:</label>
                <span>{{ supplier.phone }}</span>
              </div>
              <div class="info-item" *ngIf="supplier.website">
                <label>Website:</label>
                <a [href]="supplier.website" target="_blank">{{ supplier.website }}</a>
              </div>
              <div class="info-item" *ngIf="supplier.taxId">
                <label>Tax ID:</label>
                <span>{{ supplier.taxId }}</span>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Address Information -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon>location_on</mat-icon>
                Address
              </mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="address">
                <div>{{ supplier.address.street }}</div>
                <div>{{ supplier.address.city }}, {{ supplier.address.state }} {{ supplier.address.zipCode }}</div>
                <div>{{ supplier.address.country }}</div>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Business Information -->
          <mat-card class="info-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon>business</mat-icon>
                Business Information
              </mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-item">
                <label>Payment Terms:</label>
                <span>{{ supplier.paymentTerms }}</span>
              </div>
              <div class="info-item">
                <label>Created:</label>
                <span>{{ supplier.createdAt | date:'medium' }}</span>
              </div>
              <div class="info-item">
                <label>Last Updated:</label>
                <span>{{ supplier.updatedAt | date:'medium' }}</span>
              </div>
            </mat-card-content>
          </mat-card>

          <!-- Notes -->
          <mat-card class="info-card full-width" *ngIf="supplier.notes">
            <mat-card-header>
              <mat-card-title>
                <mat-icon>note</mat-icon>
                Notes
              </mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p class="notes-content">{{ supplier.notes }}</p>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Quick Actions -->
        <mat-card class="actions-card">
          <mat-card-header>
            <mat-card-title>Quick Actions</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="action-buttons">
              <button mat-raised-button color="primary" 
                      [routerLink]="['/purchase-orders/new']" 
                      [queryParams]="{supplierId: supplier.id}">
                <mat-icon>add_shopping_cart</mat-icon>
                Create Purchase Order
              </button>
              <button mat-raised-button 
                      [routerLink]="['/purchase-orders']" 
                      [queryParams]="{supplierId: supplier.id}">
                <mat-icon>list</mat-icon>
                View Purchase Orders
              </button>
              <button mat-raised-button 
                      [routerLink]="['/products']" 
                      [queryParams]="{supplierId: supplier.id}">
                <mat-icon>inventory</mat-icon>
                View Products
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>

    <div *ngIf="loading" class="loading-container">
      <app-loading-spinner message="Loading supplier details..."></app-loading-spinner>
    </div>
  `,
  styles: [`
    .supplier-detail-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .detail-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 32px;
    }

    .back-button {
      margin-top: 8px;
    }

    .header-content {
      flex: 1;
    }

    .supplier-title {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 8px;
    }

    .supplier-title h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 300;
    }

    .header-content p {
      margin: 0;
      color: #666;
      font-size: 1.1rem;
    }

    .header-actions {
      display: flex;
      gap: 12px;
    }

    .detail-content {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
    }

    .info-card {
      height: fit-content;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    .info-card mat-card-title {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .info-item:last-child {
      border-bottom: none;
    }

    .info-item label {
      font-weight: 500;
      color: #666;
    }

    .info-item span,
    .info-item a {
      color: #333;
    }

    .address div {
      line-height: 1.5;
    }

    .notes-content {
      white-space: pre-wrap;
      line-height: 1.6;
      margin: 0;
    }

    .actions-card {
      margin-top: 24px;
    }

    .action-buttons {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .action-buttons button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .loading-container {
      padding: 48px;
    }

    @media (max-width: 768px) {
      .supplier-detail-container {
        padding: 16px;
      }

      .detail-header {
        flex-direction: column;
        align-items: stretch;
      }

      .supplier-title {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }

      .header-actions {
        justify-content: stretch;
      }

      .header-actions button {
        flex: 1;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }

      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class SupplierDetailComponent implements OnInit {
  supplier: Supplier | null = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supplierService: SupplierService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSupplier(id);
    }
  }

  private loadSupplier(id: string): void {
    this.loading = true;
    this.supplierService.getSupplier(id).subscribe({
      next: (supplier) => {
        this.supplier = supplier;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading supplier:', error);
        this.snackBar.open('Error loading supplier', 'Close', { duration: 3000 });
        this.router.navigate(['/suppliers']);
        this.loading = false;
      }
    });
  }

  deleteSupplier(): void {
    if (!this.supplier) return;

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Supplier',
        message: `Are you sure you want to delete "${this.supplier.name}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && this.supplier) {
        this.supplierService.deleteSupplier(this.supplier.id).subscribe({
          next: () => {
            this.snackBar.open('Supplier deleted successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/suppliers']);
          },
          error: (error) => {
            console.error('Error deleting supplier:', error);
            this.snackBar.open('Error deleting supplier', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }
}