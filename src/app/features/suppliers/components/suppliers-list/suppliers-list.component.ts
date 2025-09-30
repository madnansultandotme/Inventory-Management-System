import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

import { SupplierService } from '../../../../core/services/supplier.service';
import { Supplier, SupplierFilters } from '../../../../shared/models/supplier.model';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-suppliers-list',
  template: `
    <div class="suppliers-container">
      <div class="suppliers-header">
        <div class="header-content">
          <h1>Suppliers</h1>
          <p>Manage your supplier relationships and contact information</p>
        </div>
        <button mat-raised-button color="primary" routerLink="/suppliers/new">
          <mat-icon>add</mat-icon>
          Add Supplier
        </button>
      </div>

      <mat-card class="filters-card">
        <mat-card-content>
          <div class="filters-row">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search suppliers...</mat-label>
              <input matInput (input)="onSearchChange($event)" [value]="searchTerm">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Status</mat-label>
              <mat-select (selectionChange)="onStatusChange($event.value)" [value]="filters.status || ''">
                <mat-option value="">All</mat-option>
                <mat-option value="active">Active</mat-option>
                <mat-option value="inactive">Inactive</mat-option>
              </mat-select>
            </mat-form-field>

            <button mat-button (click)="clearFilters()" *ngIf="hasActiveFilters()">
              <mat-icon>clear</mat-icon>
              Clear Filters
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <mat-card class="table-card">
        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="dataSource" matSort class="suppliers-table">
              <ng-container matColumnDef="name">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
                <td mat-cell *matCellDef="let supplier">
                  <div class="supplier-info">
                    <strong>{{ supplier.name }}</strong>
                    <small>{{ supplier.contactPerson }}</small>
                  </div>
                </td>
              </ng-container>

              <ng-container matColumnDef="contact">
                <th mat-header-cell *matHeaderCellDef>Contact</th>
                <td mat-cell *matCellDef="let supplier">
                  <div class="contact-info">
                    <div>{{ supplier.email }}</div>
                    <div>{{ supplier.phone }}</div>
                  </div>
                </td>
              </ng-container>

              <ng-container matColumnDef="location">
                <th mat-header-cell *matHeaderCellDef>Location</th>
                <td mat-cell *matCellDef="let supplier">
                  {{ supplier.address.city }}, {{ supplier.address.state }}
                </td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let supplier">
                  <mat-chip-set>
                    <mat-chip [color]="supplier.status === 'active' ? 'primary' : 'warn'" selected>
                      {{ supplier.status | titlecase }}
                    </mat-chip>
                  </mat-chip-set>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let supplier">
                  <button mat-icon-button [matMenuTriggerFor]="actionMenu">
                    <mat-icon>more_vert</mat-icon>
                  </button>
                  <mat-menu #actionMenu="matMenu">
                    <button mat-menu-item (click)="viewSupplier(supplier.id)">
                      <mat-icon>visibility</mat-icon>
                      View Details
                    </button>
                    <button mat-menu-item (click)="editSupplier(supplier.id)">
                      <mat-icon>edit</mat-icon>
                      Edit
                    </button>
                    <button mat-menu-item (click)="deleteSupplier(supplier)" class="delete-action">
                      <mat-icon>delete</mat-icon>
                      Delete
                    </button>
                  </mat-menu>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;" 
                  (click)="viewSupplier(row.id)" class="clickable-row"></tr>
            </table>

            <div *ngIf="loading" class="loading-container">
              <app-loading-spinner message="Loading suppliers..."></app-loading-spinner>
            </div>

            <div *ngIf="!loading && dataSource.data.length === 0" class="no-data">
              <mat-icon>business</mat-icon>
              <h3>No suppliers found</h3>
              <p>Get started by adding your first supplier</p>
              <button mat-raised-button color="primary" routerLink="/suppliers/new">
                Add Supplier
              </button>
            </div>
          </div>

          <mat-paginator
            [length]="totalItems"
            [pageSize]="pageSize"
            [pageSizeOptions]="[10, 25, 50, 100]"
            (page)="onPageChange($event)"
            showFirstLastButtons>
          </mat-paginator>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .suppliers-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .suppliers-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .header-content h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 300;
    }

    .header-content p {
      margin: 0;
      color: #666;
    }

    .filters-card {
      margin-bottom: 24px;
    }

    .filters-row {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-field {
      flex: 1;
      min-width: 300px;
    }

    .table-card {
      overflow: hidden;
    }

    .table-container {
      position: relative;
      min-height: 400px;
    }

    .suppliers-table {
      width: 100%;
    }

    .supplier-info strong {
      display: block;
      font-size: 14px;
    }

    .supplier-info small {
      color: #666;
      font-size: 12px;
    }

    .contact-info div {
      font-size: 13px;
      line-height: 1.4;
    }

    .clickable-row {
      cursor: pointer;
    }

    .clickable-row:hover {
      background-color: #f5f5f5;
    }

    .delete-action {
      color: #f44336;
    }

    .loading-container {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      z-index: 10;
    }

    .no-data {
      text-align: center;
      padding: 48px 24px;
      color: #666;
    }

    .no-data mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    @media (max-width: 768px) {
      .suppliers-container {
        padding: 16px;
      }

      .suppliers-header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }

      .filters-row {
        flex-direction: column;
        align-items: stretch;
      }

      .search-field {
        min-width: unset;
      }
    }
  `]
})
export class SuppliersListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['name', 'contact', 'location', 'status', 'actions'];
  dataSource = new MatTableDataSource<Supplier>();
  
  loading = false;
  totalItems = 0;
  pageSize = 25;
  currentPage = 0;
  
  filters: SupplierFilters = {};
  searchTerm = '';
  private searchSubject = new Subject<string>();

  constructor(
    private supplierService: SupplierService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(searchTerm => {
      this.filters.search = searchTerm || undefined;
      this.loadSuppliers();
    });
  }

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.loading = true;
    const filters = {
      ...this.filters,
      page: this.currentPage + 1,
      limit: this.pageSize
    };

    this.supplierService.getSuppliers(filters).subscribe({
      next: (response) => {
        this.dataSource.data = response.suppliers;
        this.totalItems = response.total;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading suppliers:', error);
        this.snackBar.open('Error loading suppliers', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onSearchChange(event: any): void {
    this.searchTerm = event.target.value;
    this.searchSubject.next(this.searchTerm);
  }

  onStatusChange(status: string): void {
    this.filters.status = status || undefined;
    this.currentPage = 0;
    this.loadSuppliers();
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSuppliers();
  }

  clearFilters(): void {
    this.filters = {};
    this.searchTerm = '';
    this.currentPage = 0;
    this.loadSuppliers();
  }

  hasActiveFilters(): boolean {
    return !!(this.filters.search || this.filters.status);
  }

  viewSupplier(id: string): void {
    this.router.navigate(['/suppliers', id]);
  }

  editSupplier(id: string): void {
    this.router.navigate(['/suppliers', id, 'edit']);
  }

  deleteSupplier(supplier: Supplier): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Supplier',
        message: `Are you sure you want to delete "${supplier.name}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.supplierService.deleteSupplier(supplier.id).subscribe({
          next: () => {
            this.snackBar.open('Supplier deleted successfully', 'Close', { duration: 3000 });
            this.loadSuppliers();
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