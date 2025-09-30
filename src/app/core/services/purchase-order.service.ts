import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { 
  PurchaseOrder, 
  PurchaseOrderFilters, 
  PurchaseOrderResponse,
  CreatePurchaseOrderRequest 
} from '../../shared/models/purchase-order.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PurchaseOrderService {
  private readonly API_URL = `${environment.apiUrl}/purchase-orders`;

  constructor(private http: HttpClient) {}

  getPurchaseOrders(filters: PurchaseOrderFilters = {}): Observable<PurchaseOrderResponse> {
    let params = new HttpParams();
    
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());
    if (filters.search) params = params.set('search', filters.search);
    if (filters.status) params = params.set('status', filters.status);
    if (filters.supplierId) params = params.set('supplierId', filters.supplierId);
    if (filters.dateFrom) params = params.set('dateFrom', filters.dateFrom.toISOString());
    if (filters.dateTo) params = params.set('dateTo', filters.dateTo.toISOString());

    return this.http.get<PurchaseOrderResponse>(this.API_URL, { params });
  }

  getPurchaseOrder(id: string): Observable<PurchaseOrder> {
    return this.http.get<PurchaseOrder>(`${this.API_URL}/${id}`);
  }

  createPurchaseOrder(order: CreatePurchaseOrderRequest): Observable<PurchaseOrder> {
    return this.http.post<PurchaseOrder>(this.API_URL, order);
  }

  updatePurchaseOrder(id: string, order: Partial<PurchaseOrder>): Observable<PurchaseOrder> {
    return this.http.put<PurchaseOrder>(`${this.API_URL}/${id}`, order);
  }

  updateOrderStatus(id: string, status: PurchaseOrder['status']): Observable<PurchaseOrder> {
    return this.http.patch<PurchaseOrder>(`${this.API_URL}/${id}/status`, { status });
  }

  deletePurchaseOrder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  receiveOrder(id: string, receivedItems: { productId: string; receivedQuantity: number }[]): Observable<PurchaseOrder> {
    return this.http.post<PurchaseOrder>(`${this.API_URL}/${id}/receive`, { receivedItems });
  }

  exportOrderPDF(id: string): Observable<Blob> {
    return this.http.get(`${this.API_URL}/${id}/export`, {
      responseType: 'blob'
    });
  }
}