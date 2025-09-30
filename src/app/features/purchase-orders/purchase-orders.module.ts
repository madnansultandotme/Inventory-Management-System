import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { PurchaseOrdersListComponent } from './components/purchase-orders-list/purchase-orders-list.component';
import { PurchaseOrderFormComponent } from './components/purchase-order-form/purchase-order-form.component';
import { PurchaseOrderDetailComponent } from './components/purchase-order-detail/purchase-order-detail.component';

const routes: Routes = [
  {
    path: '',
    component: PurchaseOrdersListComponent
  },
  {
    path: 'new',
    component: PurchaseOrderFormComponent
  },
  {
    path: ':id',
    component: PurchaseOrderDetailComponent
  },
  {
    path: ':id/edit',
    component: PurchaseOrderFormComponent
  }
];

@NgModule({
  declarations: [
    PurchaseOrdersListComponent,
    PurchaseOrderFormComponent,
    PurchaseOrderDetailComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class PurchaseOrdersModule { }