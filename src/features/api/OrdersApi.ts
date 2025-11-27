import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { apiDomain } from '../../apiDomain/Apidomain'
import type { Orders } from '../../Types/types'

interface RecentOrders {
    message: string
    order_id:number;
    restaurant_id:number;
    customer_id: number;
    order_type: string;
    total_amount:number;
    status:string;
    created_at: string
}

interface FavoriteItems {
    id:number;
    name:string;
    price:number;
    image:string;
    orders:number;
}


export const OrderItemsApi = createApi({
    reducerPath: 'orderItemsApi',
    baseQuery: fetchBaseQuery({ baseUrl: apiDomain}),
    endpoints: (builder) => ({
        //getAllOrders
        getAllOrders: builder.query<Orders[], void>({
            query: () => 'users/orders'
        }),

        getAllOrdersByCustomerId: builder.query<Orders[], number>({
            query: (user_id) => `users/orders/customer/${user_id}`
        }),
        getFavourites: builder.query<FavoriteItems[], { user_id: number }>({
            query: ({ user_id }) => `users/favourites/${user_id}`
        }),
        getOverview: builder.query<Orders[], { user_id: number }>({
            query: ({ user_id }) => `users/overview/${user_id}`
        }),
        getRecentOrdersByCustomerId: builder.query<RecentOrders[], { user_id: number }>({
            query: ({ user_id }) => `users/orders/customer/${user_id}`
        }),
    }),
})