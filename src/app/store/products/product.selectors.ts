import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from './product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectProducts = createSelector(
  selectProductState,
  (state) => state.products
);

export const selectProductsLoading = createSelector(
  selectProductState,
  (state) => state.loading
);

export const selectProductsError = createSelector(
  selectProductState,
  (state) => state.error
);

export const selectProductsTotal = createSelector(
  selectProductState,
  (state) => state.total
);

export const selectProductsPage = createSelector(
  selectProductState,
  (state) => state.page
);

export const selectProductsTotalPages = createSelector(
  selectProductState,
  (state) => state.totalPages
);

export const selectProductsFilters = createSelector(
  selectProductState,
  (state) => state.filters
);

export const selectLowStockProducts = createSelector(
  selectProducts,
  (products) => products.filter(p => p.quantity > 0 && p.quantity < 10)
);

export const selectOutOfStockProducts = createSelector(
  selectProducts,
  (products) => products.filter(p => p.quantity === 0)
);