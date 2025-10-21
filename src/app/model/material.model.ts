export interface Material {
  id?: number;
  name: string;
  description: string;
  unitPrice: number;
  stockQuantity: number;
  minStock: number;
  supplier: Supplier;
  createdAt?: string;
  updatedAt?: string;
}

export interface Supplier {
  id: number;
  name: string;
  contactEmail: string;
  phone: string;
  address: string;
  ruc: string;
  createdAt?: string;
  updatedAt?: string;
}

