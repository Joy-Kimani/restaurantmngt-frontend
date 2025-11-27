import { configureStore } from '@reduxjs/toolkit'
import { AuthApi } from '../features/api/AuthApi'
import {persistReducer, persistStore} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import authSlice from '../features/slice/AuthSlice'
import { MenuItemApi } from '../features/api/MenuItemApi'
import { OrderItemsApi } from '../features/api/OrdersApi'
import { AdminApi } from '../features/api/AdminApi'
import { cartSlice } from '../features/slice/CartSlice'
import cartReducer from '../features/slice/CartSlice'

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['isAuthenticated','token', 'user'] // in the browser only thses will be kept track of in the local storage
}

const cartPersitedConfig = {
  key: "cart",
  storage,
  whitelist: ['itemsByUser']
}

const persistedAuthReducer = persistReducer(authPersistConfig, authSlice)
const persistedCartReducer = persistReducer(cartPersitedConfig, cartSlice.reducer)

export const store = configureStore({
  reducer: {
    [AuthApi.reducerPath]:AuthApi.reducer,
    [MenuItemApi.reducerPath]: MenuItemApi.reducer,
    [OrderItemsApi.reducerPath]: OrderItemsApi.reducer,
    [AdminApi.reducerPath]: AdminApi.reducer,
   

    //add the auth slice router(one that is persisted)
    authSlice:persistedAuthReducer,
    //add cartslice to handle cart logic
    cartSlice: persistedCartReducer

  },

   middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(AuthApi.middleware, MenuItemApi.middleware, OrderItemsApi.middleware, AdminApi.middleware)
})
//export the persrsted store
export const persistor = persistStore(store)


// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch