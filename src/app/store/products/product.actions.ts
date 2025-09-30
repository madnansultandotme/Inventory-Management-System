import { createAction, props } from '@ngrx/store';
import { Product, ProductFilters, ProductResponse } from '../../shared/models/product.model';

export const loadProducts = createAction(
  '[Product] Load Products',
  props<{ filters?: ProductFilters }>()
);

export const loadProductsSuccess = createAction(
  '[Product] Load Products Success',
  props<{ response: ProductResponse }>()
);

export const loadProductsFailure = createAction(
  '[Product] Load Products Failure',
  props<{ error: string }>()
);

export const createProduct = createAction(
  '[Product] Create Product',
  props<{ product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> }>()
);

export const createProductSuccess = createAction(
  '[Product] Create Product Success',
  props<{ product: Product }>()
);

export const createProductFailure = createAction(
  '[Product] Create Product Failure',
  props<{ error: string }>()
);

export const updateProduct = createAction(
  '[Product] Update Product',
  props<{ id: string; product: Partial<Product> }>()
);

export const updateProductSuccess = createAction(
  '[Product] Update Product Success',
  props<{ product: Product }>()
);

export const updateProductFailure = createAction(
  '[Product] Update Product Failure',
  props<{ error: string }>()
);

export const deleteProduct = createAction(
  '[Product] Delete Product',
  props<{ id: string }>()
);

export const deleteProductSuccess = createAction(
  '[Product] Delete Product Success',
  props<{ id: string }>()
);

export const deleteProductFailure = createAction(
  '[Product] Delete Product Failure',
  props<{ error: string }>()
);

export const setFilters = createAction(
  '[Product] Set Filters',
  props<{ filters: ProductFilters }>()
);

export const clearFilters = createAction('[Product] Clear Filters');