export interface Category {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  productCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryFilters {
  page?: number;
  limit?: number;
  search?: string;
}

export interface CategoryResponse {
  categories: Category[];
  total: number;
  page: number;
  totalPages: number;
}