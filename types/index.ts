export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  hoverImage: string;
  images: string[];
  category: string;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  description: string;
  rating: number;
  reviewCount: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Returned';
  date: string;
  trackingNumber: string;
  address: Address;
  paymentMethod: 'card' | 'upi' | 'cod' | 'bank';
  paymentStatus: 'Pending' | 'Completed' | 'Failed';
  statusHistory: { status: string; date: string; message: string }[];
}