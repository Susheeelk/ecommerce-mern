import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchProducts } from "../feature/productSlice";

const Products = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { products, loading, error } = useSelector((state) => state.product);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleClick = (id) => {
        navigate(`/products/${id}`); // route to single product details page
    };

    if (loading)
        return (
            <div className="text-center py-16 text-lg font-semibold text-gray-600">
                Loading products...
            </div>
        );

    if (error)
        return (
            <div className="text-center py-16 text-red-500 font-semibold">
                {error}
            </div>
        );

    return (
        <div className="mx-auto max-w-7xl px-4 py-6 pt-20">
            {/* Heading */}
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-6">
                Explore Products
            </h2>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {products && products.length > 0 ? (
                    products.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer"
                            onClick={() => handleClick(product._id)}
                        >
                            <div className="w-full h-36 sm:h-40 md:h-48">
                                <img
                                    src={product.images?.[0] || "https://via.placeholder.com/300x200"}
                                    alt={product.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover rounded-t-lg"
                                />
                            </div>

                            <div className="p-3">
                                <h3 className="text-sm sm:text-base font-semibold truncate">
                                    {product.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-500 truncate">
                                    {product.category?.name || "Uncategorized"}
                                </p>

                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs sm:text-sm font-medium bg-green-500 text-white px-2 py-0.5 rounded">
                                        ⭐ {product.rating || "4.0"}
                                    </span>
                                    <span className="text-xs sm:text-sm text-gray-600">
                                        ₹{product.finalPrice}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500 text-sm sm:text-base py-10">
                        No products found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Products;
