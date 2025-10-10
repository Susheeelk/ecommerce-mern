import { createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../api/axios";

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: [],
        product: null,
        topProducts: [],
        topCategories: [],
        topBrands: [],
        loading: false,
        error: null,
    },
    reducers: {
        setLoading: (state, action) => { state.loading = action.payload; },
        setError: (state, action) => { state.error = action.payload; },
        setProducts: (state, action) => { state.products = action.payload; },
        setProduct: (state, action) => { state.product = action.payload; },
        addProduct: (state, action) => { state.products.push(action.payload); },
        updateProduct: (state, action) => {
            const index = state.products.findIndex(p => p._id === action.payload._id);
            if (index !== -1) state.products[index] = action.payload;
        },
        deleteProduct: (state, action) => {
            state.products = state.products.filter(p => p._id !== action.payload);
        },
        setTopProducts: (state, action) => { state.topProducts = action.payload; },
        setTopBrands: (state, action) => { state.topBrands = action.payload; },
        setTopCategories: (state, action) => { state.topCategories = action.payload; },
    },
});

export const {
    setLoading, setError, setProducts, setProduct,
    addProduct, updateProduct, deleteProduct,
    setTopProducts, setTopCategories, setTopBrands
} = productSlice.actions;

export default productSlice.reducer;

// -----------------------------
// Async Actions
// -----------------------------

export const fetchProducts = () => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const { data } = await axiosInstance.get("/product");
        dispatch(setProducts(data.products));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    } finally {
        dispatch(setLoading(false));
    }
};

export const fetchProductById = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const { data } = await axiosInstance.get(`/product/${id}`);
        dispatch(setProduct(data.product));
        return data
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    } finally {
        dispatch(setLoading(false));
    }
};

// ✅ Corrected createProduct
export const createProduct = (formData) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const { data } = await axiosInstance.post("/product", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        dispatch(addProduct(data.product));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    } finally { dispatch(setLoading(false)); }
};

export const editProduct = (id, formData) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        const { data } = await axiosInstance.put(`/product/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        dispatch(updateProduct(data.product));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    } finally { dispatch(setLoading(false)); }
};


export const removeProduct = (id) => async (dispatch) => {
    try {
        dispatch(setLoading(true));
        await axiosInstance.delete(`/product/${id}`);
        dispatch(deleteProduct(id));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    } finally { dispatch(setLoading(false)); }
};

export const fetchTopProducts = () => async (dispatch) => {
    try {
        const { data } = await axiosInstance.get("/product/top/discount-rating");
        dispatch(setTopProducts(data.products));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    }
};

// fetch top brands
export const fetchTopBrands = () => async (dispatch) => {
    try {
        const { data } = await axiosInstance.get("/product/top/brands");
        dispatch(setTopBrands(data.products));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    }
};
export const fetchTopCategories = () => async (dispatch) => {
    try {
        const { data } = await axiosInstance.get("/product/top/categories");
        dispatch(setTopCategories(data.categories));
    } catch (err) {
        dispatch(setError(err.response?.data?.message || err.message));
    }
};
