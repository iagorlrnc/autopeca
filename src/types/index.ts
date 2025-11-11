export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  logo_url: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  code: string;
  category_id: string;
  brand_id: string;
  price: number;
  original_price?: number;
  stock: number;
  is_original: boolean;
  images: string[];
  specifications: Record<string, string>;
  featured: boolean;
  created_at: string;
  category?: Category;
  brand?: Brand;
}

export interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  session_id?: string;
  product?: Product;
}

export interface Order {
  id: string;
  status: string;
  total: number;
  shipping_cost: number;
  discount: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipcode: string;
  };
  tracking_code?: string;
  created_at: string;
}
