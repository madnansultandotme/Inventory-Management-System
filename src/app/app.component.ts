import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter } from 'rxjs/operators';

import { AppState } from './store';
import { selectIsAuthenticated, selectUser } from './store/auth/auth.selectors';
import { checkAuth } from './store/auth/auth.actions';
import { User } from './shared/models/user.model';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <app-header 
        *ngIf="isAuthenticated$ | async"
        [user]="user$ | async">
      </app-header>
      
      <main class="main-content" [class.with-header]="isAuthenticated$ | async">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .main-content {
      flex: 1;
      background-color: #f5f5f5;
    }
    
    .main-content.with-header {
      margin-top: 64px;
    }
  `]
})
export class AppComponent implements OnInit {
  isAuthenticated$: Observable<boolean>;
  user$: Observable<User | null>;

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
    this.user$ = this.store.select(selectUser);
  }

  ngOnInit() {
    this.store.dispatch(checkAuth());
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      // Handle route changes if needed
    });
  }
}