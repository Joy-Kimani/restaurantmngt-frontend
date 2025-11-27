import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { apiDomain } from '../../apiDomain/Apidomain'

// interface for admin data

export interface Customer {
  user_id: string; 
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string | null; 
  created_at: Date; 
}

export interface MenuItem {
  menu_item_id: string;
  name: string;
  description: string;
  price: number;
  is_available: boolean;
  restaurant_name: string; 
  category_name: string | null; 
}

export interface Order {
  order_id: string;
  order_type: 'Delivery' | 'Pickup' | string; 
  status: 'Pending' | 'Confirmed' | 'Delivered' | 'Cancelled' | string;
  total_amount: number;
  created_at: Date;
  customer_name: string; 
  restaurant_name: string; 
}

export interface Restaurant {
  restaurant_id: string;
  owner_id: string; 
  address: string; 
  phone_number: string | null; 
  created_at: Date; 
  owner_name: string | null; 
}

export const AdminApi = createApi({
    reducerPath: 'AdminApi',
    baseQuery: fetchBaseQuery({ baseUrl: apiDomain}),
    endpoints: (builder) => ({
        getAllRestaurants: builder.query<Restaurant[], void>({
            query: () => 'admin/restaurants'
        }),
        getAllCustomers: builder.query<Customer[], void>({
            query: () => '/admin/customers'
        }),
        getAllMenuItems: builder.query<MenuItem[], void>({
            query: () => '/admin/menu-items'
        }),
        getAllOrders: builder.query<Order[], void>({
            query: () => '/admin/orders'
        }),

        // update
        
    })
})