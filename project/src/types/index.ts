export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'seeds' | 'fertilizers' | 'pesticides';
  price: number;
  unit: string;
  image: string;
  description: string;
  rating: number;
  stock: number;
  verified: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  userType: 'farmer' | 'seller';
}