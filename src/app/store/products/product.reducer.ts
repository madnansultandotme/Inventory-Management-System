import { createReducer, on } from '@ngrx/store';
import { Product, ProductFilters } from '../../shared/models/product.model';
import * as ProductActions from './product.actions';

export interface ProductState {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
  filters: ProductFilters;
  loading: boolean;
  error: string | null;
}

export const initialState: ProductState = {
  products: [],
  total: 0,
  page: 1,
  totalPages: 0,
  filters: {},
  loading: false,
  error: null
};

export const productReducer = createReducer(
  initialState,
  on(ProductActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ProductActions.loadProductsSuccess, (state, { response }) => ({
    ...state,
    products: response.products,
    total: response.total,
    page: response.page,
    totalPages: response.totalPages,
    loading: false,
    error: null
  })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(ProductActions.createProductSuccess, (state, { product }) => ({
    ...state,
    products: [product, ...state.products],
    total: state.total + 1
  })),
  on(ProductActions.updateProductSuccess, (state, { product }) => ({
    ...state,
    products: state.products.map(p => p.id === product.id ? product : p)
  })),
  on(ProductActions.deleteProductSuccess, (state, { id }) => ({
    ...state,
    products: state.products.filter(p => p.id !== id),
    total: state.total - 1
  })),
  on(ProductActions.setFilters, (state, { filters }) => ({
    ...state,
    filters: { ...state.filters, ...filters }
  })),
  on(ProductActions.clearFilters, (state) => ({
    ...state,
    filters: {}
  }))
);