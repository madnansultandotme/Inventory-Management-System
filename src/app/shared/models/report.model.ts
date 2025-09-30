export interface SalesReport {
  productId: string;
  productName: string;
  sku: string;
  unitsSold: number;
  totalRevenue: number;
  averagePrice: number;
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalSuppliers: number;
  pendingOrders: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalRevenue: number;
}