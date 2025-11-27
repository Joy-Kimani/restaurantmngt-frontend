import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  menu_item_id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  itemsByUser: {
    [userId: string]: CartItem[];
  };
}

const initialState: CartState = {
  itemsByUser: {},
};

const getUserIdFromLocalStorage = () => {
  const authState = localStorage.getItem("persist:auth");
  if (authState) {
    try {
      const parsedAuth = JSON.parse(authState);
      const user = JSON.parse(parsedAuth.user);
      return user?.user_id;
    } catch (error) {
      console.error("Failed to parse auth state", error);
      return null;
    }
  }
  return null;
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const userId = getUserIdFromLocalStorage();
      if (!userId){
        return;
      }

      const items = state.itemsByUser[userId] || [];
      const existingItem = items.find(i => i.menu_item_id === action.payload.menu_item_id);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        items.push(action.payload);
        state.itemsByUser[userId] = items;
      }

      console.log(items)

    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      const userId = getUserIdFromLocalStorage();
      if (!userId) return;

      const items = state.itemsByUser[userId] || [];
      state.itemsByUser[userId] = items.filter(item => item.menu_item_id !== action.payload);
    },

    increaseQty: (state, action: PayloadAction<number>) => {
      const userId = getUserIdFromLocalStorage();
      if (!userId) return;

      const items = state.itemsByUser[userId] || [];
      const item = items.find(i => i.menu_item_id === action.payload);
      if (item) item.quantity++;
      state.itemsByUser[userId] = items;
    },

    decreaseQty: (state, action: PayloadAction<number>) => {
      const userId = getUserIdFromLocalStorage();
      if (!userId) return;

      const items = state.itemsByUser[userId] || [];
      const item = items.find(i => i.menu_item_id === action.payload);
      if (item && item.quantity > 1) item.quantity--;
      state.itemsByUser[userId] = items;
    },

    clearCart: (state) => {
      const userId = getUserIdFromLocalStorage();
      if (!userId) return;
      state.itemsByUser[userId] = [];
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;