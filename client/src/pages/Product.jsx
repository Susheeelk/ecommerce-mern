import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

import {
    fetchTopProducts,
    fetchTopCategories,
    fetchTopBrands,
    fetchProducts,
} from "../feature/productSlice";
import { addToCart } from "../feature/cartSlice";
import { addToWishlist } from "../feature/wishlistSlice";

const Product = ({ categoryId }) => {
    const dispatch = useDispatch();
    const { products, topBrands, topProducts, topCategories, loading, error } = useSelector(
        (state) => state.product
    );
    const { cartItems } = useSelector((state) => state.cart);
    const user = useSelector((state) => state.user.userData);
    const [hoveredCard, setHoveredCard] = useState(null);

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchTopBrands());
        dispatch(fetchTopProducts());
        dispatch(fetchTopCategories());
    }, [dispatch]);

    // ✅ Check if product is in the logged-in user's cart only
    const isInCart = (productId) => {
        if (!user) return false;
        return cartItems.some(
            (item) => item.userId === user._id && item.product._id === productId
        );
    };

    // filter function here
    const filteredProducts = categoryId
        ? products?.filter((p) => p.category?._id === categoryId)
        : [];



    const handleAddToCart = (product) => {
        if (!user) {
            toast.error("Please login to add items to your cart");
            return;
        }
        if (isInCart(product._id)) {
            toast.info("This product is already in your cart");
            return;
        }
        dispatch(addToCart({ product, quantity: 1, userId: user._id }));
        toast.success(`${product.name} added to cart`);
    };

    const handleAddToWishlist = (product) => {
        if (!user) {
            toast.error("Please login to add items to your wishlist");
            return;
        }
        dispatch(addToWishlist({ product, userId: user._id }));
        toast.success(`${product.name} added to wishlist`);
    };

    if (loading) return <div className="text-center py-10 text-lg">Loading...</div>;
    if (error) return <div className="text-center py-10 text-red-500 font-semibold">{error}</div>;

    const renderProductCard = (p) => (
        <div
            key={p._id}
            className={`shadow-lg rounded-lg p-4 relative transform transition-transform duration-300 
                hover:scale-105 hover:shadow-2xl hover:-translate-y-2`}
            onMouseEnter={() => setHoveredCard(p._id)}
            onMouseLeave={() => setHoveredCard(null)}
        >
            <Link to={`/products/${p._id}`}>
                <img
                    src={p.images?.[0]}
                    alt={p.name}
                    className="w-full h-40 object-cover rounded transition-transform duration-300 transform hover:scale-110"
                />
                <h3 className="mt-2 font-semibold text-lg">{p.name}</h3>
                <p className="text-gray-500 text-sm">{p.category?.name}</p>
                <div className="flex items-center mt-1 gap-2">
                    <p className="font-bold text-blue-600">₹{p.finalPrice}</p>
                    {p.discount > 0 && (
                        <>
                            <p className="text-gray-400 line-through">₹{p.price}</p>
                            <p className="text-gray-400">{p.discount}% off</p>
                        </>
                    )}
                </div>
            </Link>

            {hoveredCard === p._id && (
                <>
                    <div className="absolute top-2 right-2 flex flex-col gap-2">
                        <button
                            onClick={() => handleAddToWishlist(p)}
                            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition transform hover:scale-110"
                        >
                            <FaHeart />
                        </button>
                    </div>
                    <div className="absolute bottom-4 right-2 flex flex-col gap-2">
                        <button
                            onClick={() => handleAddToCart(p)}
                            disabled={user && isInCart(p._id)}
                            className={`p-2 rounded-full transition transform duration-300 ${user && isInCart(p._id)
                                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                                : "bg-blue-500 text-white hover:bg-blue-600 hover:scale-110"
                                }`}
                        >
                            <FaShoppingCart />
                        </button>
                    </div>
                </>
            )}
        </div>
    );

    // Flatten topCategories products into a single array
    const topCategoryProducts = topCategories
        ?.map((c) => c.products || [])
        .flat();

    return (
        <div className="p-4 max-w-7xl mx-auto space-y-8 relative">
            {categoryId ? (
                // ✅ If a category is selected → show filtered products
                <section>
                    <h2 className="text-2xl font-bold mb-4">Products in this Category</h2>
                    {filteredProducts?.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {filteredProducts.map(renderProductCard)}
                        </div>
                    ) : (
                        <p className="text-gray-500">No products found in this category.</p>
                    )}
                </section>
            ) : (
                // ✅ Default: show top sections
                <>
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Top Category Products</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {topCategoryProducts?.map(renderProductCard)}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Top Products</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {topProducts?.map(renderProductCard)}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Top Brands Products</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {topBrands?.map(renderProductCard)}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default Product;
