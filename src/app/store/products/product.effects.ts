import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, switchMap } from 'rxjs/operators';

import { ProductService } from '../../core/services/product.service';
import * as ProductActions from './product.actions';

@Injectable()
export class ProductEffects {
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      switchMap(({ filters }) =>
        this.productService.getProducts(filters).pipe(
          map(response => ProductActions.loadProductsSuccess({ response })),
          catchError(error => of(ProductActions.loadProductsFailure({ 
            error: error.error?.message || 'Failed to load products' 
          })))
        )
      )
    )
  );

  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.createProduct),
      exhaustMap(({ product }) =>
        this.productService.createProduct(product).pipe(
          map(createdProduct => ProductActions.createProductSuccess({ product: createdProduct })),
          catchError(error => of(ProductActions.createProductFailure({ 
            error: error.error?.message || 'Failed to create product' 
          })))
        )
      )
    )
  );

  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.updateProduct),
      exhaustMap(({ id, product }) =>
        this.productService.updateProduct(id, product).pipe(
          map(updatedProduct => ProductActions.updateProductSuccess({ product: updatedProduct })),
          catchError(error => of(ProductActions.updateProductFailure({ 
            error: error.error?.message || 'Failed to update product' 
          })))
        )
      )
    )
  );

  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProduct),
      exhaustMap(({ id }) =>
        this.productService.deleteProduct(id).pipe(
          map(() => ProductActions.deleteProductSuccess({ id })),
          catchError(error => of(ProductActions.deleteProductFailure({ 
            error: error.error?.message || 'Failed to delete product' 
          })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) {}
}