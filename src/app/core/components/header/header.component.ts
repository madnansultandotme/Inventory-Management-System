import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';

import { AppState } from '../../../store';
import { logout } from '../../../store/auth/auth.actions';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-header',
  template: `
    <mat-toolbar color="primary" class="header-toolbar">
      <span class="logo" routerLink="/dashboard">
        <mat-icon>inventory</mat-icon>
        Inventory Manager
      </span>
      
      <div class="nav-links">
        <button mat-button routerLink="/dashboard" routerLinkActive="active">
          <mat-icon>dashboard</mat-icon>
          Dashboard
        </button>
        <button mat-button routerLink="/products" routerLinkActive="active">
          <mat-icon>shopping_cart</mat-icon>
          Products
        </button>
        <button mat-button routerLink="/categories" routerLinkActive="active">
          <mat-icon>category</mat-icon>
          Categories
        </button>
        <button mat-button routerLink="/reports" routerLinkActive="active">
          <mat-icon>assessment</mat-icon>
          Reports
        </button>
        <button mat-button routerLink="/suppliers" routerLinkActive="active">
          <mat-icon>business</mat-icon>
          Suppliers
        </button>
        <button mat-button routerLink="/purchase-orders" routerLinkActive="active">
          <mat-icon>shopping_basket</mat-icon>
          Purchase Orders
        </button>
      </div>
      
      <div class="user-menu">
        <button mat-button [matMenuTriggerFor]="userMenu" class="user-button">
          <mat-icon>account_circle</mat-icon>
          {{ user?.name || 'User' }}
          <mat-icon>arrow_drop_down</mat-icon>
        </button>
        
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item (click)="onLogout()">
            <mat-icon>logout</mat-icon>
            Logout
          </button>
        </mat-menu>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header-toolbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.2rem;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      color: inherit;
    }
    
    .nav-links {
      display: flex;
      gap: 8px;
    }
    
    .nav-links button {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    
    .nav-links button.active {
      background-color: rgba(255, 255, 255, 0.1);
    }
    
    .user-menu {
      margin-left: auto;
    }
    
    .user-button {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  `]
})
export class HeaderComponent {
  @Input() user: User | null = null;

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {}

  onLogout(): void {
    this.store.dispatch(logout());
    this.router.navigate(['/auth/login']);
  }
}