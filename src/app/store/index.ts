import { ActionReducerMap } from '@ngrx/store';
import { authReducer, AuthState } from './auth/auth.reducer';
import { productReducer, ProductState } from './products/product.reducer';

export interface AppState {
  auth: AuthState;
  products: ProductState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  products: productReducer
};