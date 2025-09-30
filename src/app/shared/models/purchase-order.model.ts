export interface PurchaseOrderItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  supplierName: string;
  status: 'draft' | 'sent' | 'confirmed' | 'received' | 'cancelled';
  orderDate: Date;
  expectedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  items: PurchaseOrderItem[];
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrderFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: PurchaseOrder['status'];
  supplierId?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface PurchaseOrderResponse {
  orders: PurchaseOrder[];
  total: number;
  page: number;
  totalPages: number;
}

export interface CreatePurchaseOrderRequest {
  supplierId: string;
  expectedDeliveryDate?: Date;
  items: Omit<PurchaseOrderItem, 'id' | 'productName' | 'sku' | 'totalPrice'>[];
  notes?: string;
}