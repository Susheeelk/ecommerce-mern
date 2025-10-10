import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../feature/productSlice";

const SearchPage = () => {
    const dispatch = useDispatch()
    const { products, loading } = useSelector((state) => state.product);

    useEffect(() => {
        if (!products || products.length === 0) {
            dispatch(fetchProducts());
        }
    }, [dispatch, products]);

    // 🔍 URL se search query nikalna
    const { search } = useLocation();
    const query = new URLSearchParams(search).get("q")?.toLowerCase() || "";

    // 🔎 Filter products by name, description, brand, category
    const filtered = products.filter(
        (p) =>
            p.name?.toLowerCase().includes(query) ||
            p.description?.toLowerCase().includes(query) ||
            p.brand?.toLowerCase().includes(query) ||
            p.category?.name?.toLowerCase().includes(query)
    );

    return (
        <div className="pt-20 mx-auto max-w-6xl px-4">
            <h1 className="text-2xl font-semibold mb-4">
                Search Results for "{query}"
            </h1>

            {loading ? (
                <p className="text-gray-500">Loading products...</p>
            ) : filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filtered.map((product) => (
                        <Link
                            key={product._id}
                            to={`/products/${product._id}`}
                            className="bg-white rounded-lg shadow hover:shadow-lg transition"
                        >
                            <img
                                src={product.images?.[0] || "/placeholder.jpg"}
                                alt={product.name}
                                className="w-full h-48 object-cover rounded-t-lg"
                            />
                            <div className="p-4">
                                <h3 className="text-lg font-semibold line-clamp-1">
                                    {product.name}
                                </h3>
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    {product.description}
                                </p>
                                <div className="flex justify-between items-center mt-3">
                                    <p className="text-lg font-bold text-green-600">
                                        ₹{product.price}
                                    </p>
                                    <p className="text-sm text-gray-400">{product.brand}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500">No products found.</p>
            )}
        </div>
    );
};

export default SearchPage;
