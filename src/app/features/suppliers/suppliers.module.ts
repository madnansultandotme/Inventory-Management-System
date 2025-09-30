import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { SuppliersListComponent } from './components/suppliers-list/suppliers-list.component';
import { SupplierFormComponent } from './components/supplier-form/supplier-form.component';
import { SupplierDetailComponent } from './components/supplier-detail/supplier-detail.component';

const routes: Routes = [
  {
    path: '',
    component: SuppliersListComponent
  },
  {
    path: 'new',
    component: SupplierFormComponent
  },
  {
    path: ':id',
    component: SupplierDetailComponent
  },
  {
    path: ':id/edit',
    component: SupplierFormComponent
  }
];

@NgModule({
  declarations: [
    SuppliersListComponent,
    SupplierFormComponent,
    SupplierDetailComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class SuppliersModule { }