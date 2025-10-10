import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [], // each item: { product, quantity, userId }
    },
    reducers: {
        addToCart: (state, action) => {
            const { product, quantity, userId } = action.payload;
            if (!userId) return;

            const existing = state.cartItems.find(
                (i) => i.product._id === product._id && i.userId === userId
            );
            if (existing) {
                existing.quantity += quantity;
            } else {
                state.cartItems.push({ product, quantity, userId });
            }
        },

        removeFromCart: (state, action) => {
            const { productId, userId } = action.payload;
            state.cartItems = state.cartItems.filter(
                (i) => !(i.product._id === productId && i.userId === userId)
            );
        },

        clearCart: (state, action) => {
            const userId = action.payload;
            state.cartItems = state.cartItems.filter((i) => i.userId !== userId);
        },

        increaseQty: (state, action) => {
            const { productId, userId } = action.payload;
            const item = state.cartItems.find(
                (i) => i.product._id === productId && i.userId === userId
            );
            if (item) item.quantity++;
        },

        decreaseQty: (state, action) => {
            const { productId, userId } = action.payload;
            const item = state.cartItems.find(
                (i) => i.product._id === productId && i.userId === userId
            );
            if (item && item.quantity > 1) item.quantity--;
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    clearCart,
    increaseQty,
    decreaseQty,
} = cartSlice.actions;

export default cartSlice.reducer;
