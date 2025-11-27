export interface MenuItem {
  menu_item_id: number;
  name: string;
  description: string;
  category_name?: string;
  price: number;
  menuitemimage_url: string;
  is_available: boolean;
  rating?: number;
  prep_time?: string;
}

export interface Orders{
  order_id: number
  restaurant_id: number
  customer_id: number
  order_type: string
  status: string
  total_amount: number
  created_at: Date
}