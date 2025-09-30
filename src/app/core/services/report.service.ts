import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SalesReport } from '../../shared/models/report.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private readonly API_URL = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getSalesReport(): Observable<SalesReport[]> {
    return this.http.get<SalesReport[]>(`${this.API_URL}/sales`);
  }

  exportSalesReportCSV(): Observable<Blob> {
    return this.http.get(`${this.API_URL}/sales/export`, {
      responseType: 'blob'
    });
  }

  getInventoryReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/inventory`);
  }

  getSupplierReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/suppliers`);
  }

  getPurchaseOrderReport(dateFrom?: Date, dateTo?: Date): Observable<any[]> {
    let url = `${this.API_URL}/purchase-orders`;
    const params = new URLSearchParams();
    
    if (dateFrom) params.append('dateFrom', dateFrom.toISOString());
    if (dateTo) params.append('dateTo', dateTo.toISOString());
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    return this.http.get<any[]>(url);
  }

  exportInventoryReportCSV(): Observable<Blob> {
    return this.http.get(`${this.API_URL}/inventory/export`, {
      responseType: 'blob'
    });
  }

  exportSupplierReportCSV(): Observable<Blob> {
    return this.http.get(`${this.API_URL}/suppliers/export`, {
      responseType: 'blob'
    });
  }

  exportPurchaseOrderReportCSV(dateFrom?: Date, dateTo?: Date): Observable<Blob> {
    let url = `${this.API_URL}/purchase-orders/export`;
    const params = new URLSearchParams();
    
    if (dateFrom) params.append('dateFrom', dateFrom.toISOString());
    if (dateTo) params.append('dateTo', dateTo.toISOString());
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    return this.http.get(url, {
      responseType: 'blob'
    });
  }

  downloadCSV(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}