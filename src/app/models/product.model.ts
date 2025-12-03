export interface Product {
  id?: number; 
  sku: string;
  name: string;
  price: number;
  brand: string;
  description: string;
}

export interface UpdateProduct {
  name?: string;
  price?: number;
  brand?: string;
  description?: string;
}
