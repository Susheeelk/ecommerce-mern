import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        wishlistItems: [], // { product, userId }
    },
    reducers: {
        addToWishlist: (state, action) => {
            const { product, userId } = action.payload;
            if (!userId) return;

            const exists = state.wishlistItems.find(
                (i) => i.product._id === product._id && i.userId === userId
            );

            if (!exists) state.wishlistItems.push({ product, userId });
        },

        removeFromWishlist: (state, action) => {
            const { productId, userId } = action.payload;
            state.wishlistItems = state.wishlistItems.filter(
                (i) => !(i.product._id === productId && i.userId === userId)
            );
        },

        clearWishlistForUser: (state, action) => {
            const userId = action.payload;
            state.wishlistItems = state.wishlistItems.filter((i) => i.userId !== userId);
        },
    },
});

export const { addToWishlist, removeFromWishlist, clearWishlistForUser } = wishlistSlice.actions;
export default wishlistSlice.reducer;
