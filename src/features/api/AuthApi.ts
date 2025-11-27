import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

interface UserInfo{
    user_id: number,
    first_name: string,
    last_name: string,
    email: string,
    user_type: string,
    password:string,
    phone_number:string
}

//define Api
export const AuthApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000/api'}),
    endpoints: (builder) => ({
        //register user
        registerUser: builder.mutation< {message: string }, { first_name: string; last_name: string; email: string; phone_number: string; password: string }>({
            query:(userInfo)=>({
                url: 'auth/register',
                method: 'POST',
                body: userInfo,
            }),
        }),

        //user login
        loginUser: builder.mutation<{ token: string; userInfo:UserInfo }, { email: string; password: string }>({
            query: (credentials) => ({
                url: 'auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        
    }),
})
