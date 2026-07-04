export interface Product {
  id: string;
  name: string;
  supplier: string;
  category: string;
  price: number;
  weight: number; // kg
  image: string;
  organic_certified: boolean;
  sold: number;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}