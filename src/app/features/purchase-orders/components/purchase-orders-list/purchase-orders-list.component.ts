import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

import { PurchaseOrderService } from '../../../../core/services/purchase-order.service';
import { SupplierService } from '../../../../core/services/supplier.service';
import { PurchaseOrder, PurchaseOrderFilters } from '../../../../shared/models/purchase-order.model';
import { Supplier } from '../../../../shared/models/supplier.model';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-purchase-orders-list',
  template: `
    <div class="orders-container">
      <div class="orders-header">
        <div class="header-content">
          <h1>Purchase Orders</h1>
          <p>Manage your purchase orders and track deliveries</p>
        </div>
        <button mat-raised-button color="primary" routerLink="/purchase-orders/new">
          <mat-icon>add</mat-icon>
          Create Order
        </button>
      </div>

      <mat-card class="filters-card">
        <mat-card-content>
          <div class="filters-row">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search orders...</mat-label>
              <input matInput (input)="onSearchChange($event)" [value]="searchTerm">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Status</mat-label>
              <mat-select (selectionChange)="onStatusChange($event.value)" [value]="filters.status || ''">
                <mat-option value="">All</mat-option>
                <mat-option value="draft">Draft</mat-option>
                <mat-option value="sent">Sent</mat-option>
                <mat-option value="confirmed">Confirmed</mat-option>
                <mat-option value="received">Received</mat-option>
                <mat-option value="cancelled">Cancelled</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Supplier</mat-label>
              <mat-select (selectionChange)="onSupplierChange($event.value)" [value]="filters.supplierId || ''">
                <mat-option value="">All Suppliers</mat-option>
                <mat-option *ngFor="let supplier of suppliers" [value]="supplier.id">
                  {{ supplier.name }}
                </mat-option>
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
            <table mat-table [dataSource]="dataSource" matSort class="orders-table">
              <ng-container matColumnDef="orderNumber">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Order #</th>
                <td mat-cell *matCellDef="let order">
                  <strong>{{ order.orderNumber }}</strong>
                </td>
              </ng-container>

              <ng-container matColumnDef="supplier">
                <th mat-header-cell *matHeaderCellDef>Supplier</th>
                <td mat-cell *matCellDef="let order">
                  {{ order.supplierName }}
                </td>
              </ng-container>

              <ng-container matColumnDef="orderDate">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Order Date</th>
                <td mat-cell *matCellDef="let order">
                  {{ order.orderDate | date:'shortDate' }}
                </td>
              </ng-container>

              <ng-container matColumnDef="expectedDelivery">
                <th mat-header-cell *matHeaderCellDef>Expected Delivery</th>
                <td mat-cell *matCellDef="let order">
                  {{ order.expectedDeliveryDate | date:'shortDate' }}
                </td>
              </ng-container>

              <ng-container matColumnDef="totalAmount">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Total</th>
                <td mat-cell *matCellDef="let order">
                  {{ order.totalAmount | currency }}
                </td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let order">
                  <mat-chip-set>
                    <mat-chip [color]="getStatusColor(order.status)" selected>
                      {{ order.status | titlecase }}
                    </mat-chip>
                  </mat-chip-set>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let order">
                  <button mat-icon-button [matMenuTriggerFor]="actionMenu">
                    <mat-icon>more_vert</mat-icon>
                  </button>
                  <mat-menu #actionMenu="matMenu">
                    <button mat-menu-item (click)="viewOrder(order.id)">
                      <mat-icon>visibility</mat-icon>
                      View Details
                    </button>
                    <button mat-menu-item (click)="editOrder(order.id)" 
                            *ngIf="order.status === 'draft'">
                      <mat-icon>edit</mat-icon>
                      Edit
                    </button>
                    <button mat-menu-item (click)="updateStatus(order, 'sent')" 
                            *ngIf="order.status === 'draft'">
                      <mat-icon>send</mat-icon>
                      Send to Supplier
                    </button>
                    <button mat-menu-item (click)="updateStatus(order, 'confirmed')" 
                            *ngIf="order.status === 'sent'">
                      <mat-icon>check_circle</mat-icon>
                      Mark as Confirmed
                    </button>
                    <button mat-menu-item (click)="receiveOrder(order)" 
                            *ngIf="order.status === 'confirmed'">
                      <mat-icon>local_shipping</mat-icon>
                      Receive Order
                    </button>
                    <button mat-menu-item (click)="exportPDF(order.id)">
                      <mat-icon>picture_as_pdf</mat-icon>
                      Export PDF
                    </button>
                    <button mat-menu-item (click)="deleteOrder(order)" 
                            class="delete-action" *ngIf="order.status === 'draft'">
                      <mat-icon>delete</mat-icon>
                      Delete
                    </button>
                  </mat-menu>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;" 
                  (click)="viewOrder(row.id)" class="clickable-row"></tr>
            </table>

            <div *ngIf="loading" class="loading-container">
              <app-loading-spinner message="Loading purchase orders..."></app-loading-spinner>
            </div>

            <div *ngIf="!loading && dataSource.data.length === 0" class="no-data">
              <mat-icon>shopping_basket</mat-icon>
              <h3>No purchase orders found</h3>
              <p>Create your first purchase order to get started</p>
              <button mat-raised-button color="primary" routerLink="/purchase-orders/new">
                Create Order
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
    .orders-container {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .orders-header {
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

    .orders-table {
      width: 100%;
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
      .orders-container {
        padding: 16px;
      }

      .orders-header {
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
export class PurchaseOrdersListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['orderNumber', 'supplier', 'orderDate', 'expectedDelivery', 'totalAmount', 'status', 'actions'];
  dataSource = new MatTableDataSource<PurchaseOrder>();
  
  loading = false;
  totalItems = 0;
  pageSize = 25;
  currentPage = 0;
  
  filters: PurchaseOrderFilters = {};
  searchTerm = '';
  suppliers: Supplier[] = [];
  private searchSubject = new Subject<string>();

  constructor(
    private purchaseOrderService: PurchaseOrderService,
    private supplierService: SupplierService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(searchTerm => {
      this.filters.search = searchTerm || undefined;
      this.loadOrders();
    });
  }

  ngOnInit(): void {
    this.loadSuppliers();
    this.checkQueryParams();
    this.loadOrders();
  }

  private checkQueryParams(): void {
    const supplierId = this.route.snapshot.queryParamMap.get('supplierId');
    if (supplierId) {
      this.filters.supplierId = supplierId;
    }
  }

  private loadSuppliers(): void {
    this.supplierService.getAllSuppliers().subscribe({
      next: (suppliers) => {
        this.suppliers = suppliers;
      },
      error: (error) => {
        console.error('Error loading suppliers:', error);
      }
    });
  }

  loadOrders(): void {
    this.loading = true;
    const filters = {
      ...this.filters,
      page: this.currentPage + 1,
      limit: this.pageSize
    };

    this.purchaseOrderService.getPurchaseOrders(filters).subscribe({
      next: (response) => {
        this.dataSource.data = response.orders;
        this.totalItems = response.total;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading purchase orders:', error);
        this.snackBar.open('Error loading purchase orders', 'Close', { duration: 3000 });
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
    this.loadOrders();
  }

  onSupplierChange(supplierId: string): void {
    this.filters.supplierId = supplierId || undefined;
    this.currentPage = 0;
    this.loadOrders();
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadOrders();
  }

  clearFilters(): void {
    this.filters = {};
    this.searchTerm = '';
    this.currentPage = 0;
    this.loadOrders();
  }

  hasActiveFilters(): boolean {
    return !!(this.filters.search || this.filters.status || this.filters.supplierId);
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'draft': 'accent',
      'sent': 'primary',
      'confirmed': 'primary',
      'received': 'primary',
      'cancelled': 'warn'
    };
    return colors[status] || 'primary';
  }

  viewOrder(id: string): void {
    this.router.navigate(['/purchase-orders', id]);
  }

  editOrder(id: string): void {
    this.router.navigate(['/purchase-orders', id, 'edit']);
  }

  updateStatus(order: PurchaseOrder, status: PurchaseOrder['status']): void {
    this.purchaseOrderService.updateOrderStatus(order.id, status).subscribe({
      next: () => {
        this.snackBar.open(`Order ${status}`, 'Close', { duration: 3000 });
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error updating order status:', error);
        this.snackBar.open('Error updating order status', 'Close', { duration: 3000 });
      }
    });
  }

  receiveOrder(order: PurchaseOrder): void {
    // In a real app, this would open a dialog to specify received quantities
    const receivedItems = order.items.map(item => ({
      productId: item.productId,
      receivedQuantity: item.quantity
    }));

    this.purchaseOrderService.receiveOrder(order.id, receivedItems).subscribe({
      next: () => {
        this.snackBar.open('Order received successfully', 'Close', { duration: 3000 });
        this.loadOrders();
      },
      error: (error) => {
        console.error('Error receiving order:', error);
        this.snackBar.open('Error receiving order', 'Close', { duration: 3000 });
      }
    });
  }

  exportPDF(id: string): void {
    this.purchaseOrderService.exportOrderPDF(id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `purchase-order-${id}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error exporting PDF:', error);
        this.snackBar.open('Error exporting PDF', 'Close', { duration: 3000 });
      }
    });
  }

  deleteOrder(order: PurchaseOrder): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Purchase Order',
        message: `Are you sure you want to delete order "${order.orderNumber}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.purchaseOrderService.deletePurchaseOrder(order.id).subscribe({
          next: () => {
            this.snackBar.open('Purchase order deleted successfully', 'Close', { duration: 3000 });
            this.loadOrders();
          },
          error: (error) => {
            console.error('Error deleting purchase order:', error);
            this.snackBar.open('Error deleting purchase order', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }
}