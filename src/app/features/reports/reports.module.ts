import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { ReportsComponent } from './components/reports/reports.component';
import { SalesReportComponent } from './components/sales-report/sales-report.component';
import { InventoryReportComponent } from './components/inventory-report/inventory-report.component';
import { SupplierReportComponent } from './components/supplier-report/supplier-report.component';
import { PurchaseOrderReportComponent } from './components/purchase-order-report/purchase-order-report.component';

const routes: Routes = [
  {
    path: '',
    component: ReportsComponent
  },
  {
    path: 'sales',
    component: SalesReportComponent
  },
  {
    path: 'inventory',
    component: InventoryReportComponent
  },
  {
    path: 'suppliers',
    component: SupplierReportComponent
  },
  {
    path: 'purchase-orders',
    component: PurchaseOrderReportComponent
  }
];

@NgModule({
  declarations: [
    ReportsComponent,
    SalesReportComponent,
    InventoryReportComponent,
    SupplierReportComponent,
    PurchaseOrderReportComponent
  ],
  imports: [
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class ReportsModule { }