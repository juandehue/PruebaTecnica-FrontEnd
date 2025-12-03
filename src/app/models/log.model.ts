export interface LogProduct {
  id?: number;
  action: string;
  userId: number;
  productId: number;
  oldValue?: string;
  newValue?: string;
  createdAt?: string;
}
