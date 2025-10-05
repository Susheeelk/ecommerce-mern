
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const { product, quantity } = action.payload;

            if (!product || quantity <= 0) return;

            const existing = state.cartItems.find(item => item.product._id === product._id);
            if (existing) {
                existing.quantity += quantity;
            } else {
                state.cartItems.push({ product, quantity });
            }
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(item => item.product._id !== action.payload);
        },
        clearCart: (state) => {
            state.cartItems = [];
        },
        increaseQty: (state, action) => {
            const item = state.cartItems.find(i => i.product._id === action.payload);
            if (item) item.quantity++;
        },
        decreaseQty: (state, action) => {
            const item = state.cartItems.find(i => i.product._id === action.payload);
            if (item && item.quantity > 1) item.quantity--;
        },
    },
});

export const { addToCart, removeFromCart, clearCart, increaseQty, decreaseQty } = cartSlice.actions;
export default cartSlice.reducer;
