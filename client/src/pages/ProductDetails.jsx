import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";

import {
    fetchProductById,
    setProduct,
} from "../feature/productSlice";
import { addToCart } from "../feature/cartSlice";
import { addToWishlist } from "../feature/wishlistSlice";
import axiosInstance from "../api/axios";

const ProductDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { product, loading, error } = useSelector((state) => state.product);
    const user = useSelector((state) => state.user.userData);

    const [quantity, setQuantity] = useState(1);
    const [review, setReview] = useState({ rating: null, comment: "" });
    const [related, setRelated] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedSize, setSelectedSize] = useState("M");
    const [showAll, setShowAll] = useState(false);



    // Fetch product
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await dispatch(fetchProductById(id));

                // in your slice, fetchProductById should return data
                if (res?.related) setRelated(res.related);
                if (res?.images?.length > 0) {
                    setSelectedImage(res.images[0]);
                }
            } catch (err) {
                console.error(err);
            }
        };

        fetchData();
    }, [id, dispatch]);


    // Add to cart
    const handleAddToCart = () => {
        if (!user) {
            toast.error("Please login to add items to your cart");
            return;
        }
        if (!quantity || quantity < 1) {
            toast.error("Please select a valid quantity");
            return;
        }
        dispatch(addToCart({ product, quantity: 1, userId: user._id }));
        toast.success(`Added to cart!`);

    };

    // Add to wishlist
    const handleAddToWishlist = () => {
        if (!user) {
            toast.error("Please login to add items to your cart");
            return;
        }
        dispatch(addToWishlist({ product, userId: user._id }));
        toast.success("Added to wishlist!");
    };

    // Add review
    const handleAddReview = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axiosInstance.post(
                `/product/${id}/reviews`,
                review
            );
            if (data.success) {
                dispatch(setProduct(data.product));
                setReview({ rating: 5, comment: "" });
                toast.success("Review added!");
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Error in add review.");
        }
    };

    // Render star pattern
    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <span
                key={i}
                className={i < rating ? "text-yellow-500" : "text-gray-300"}
            >
                ★
            </span>
        ));
    };

    if (loading) return <div className="p-4">Loading...</div>;
    if (error) return <div className="p-4 text-red-500">{error}</div>;
    if (!product) return <div className="p-4">Product not found</div>;

    return (
        <div className="p-4 max-w-7xl mx-auto space-y-12 pt-20">
            {/* Product Main Section */}
            <div className="grid md:grid-cols-2 gap-8">
                {/* Image Gallery */}
                <div>
                    <div className="border rounded-lg overflow-hidden">
                        <img
                            src={selectedImage || product.images[0]}
                            alt={product.name}
                            className="w-full h-100 object-fit"
                        />
                    </div>
                    <div className="flex gap-3 mt-4">
                        {product.images.map((img, idx) => (
                            <img
                                key={idx}
                                src={img}
                                alt={`thumb-${idx}`}
                                onClick={() => setSelectedImage(img)}
                                className={`w-20 h-20 object-cover rounded-md cursor-pointer border ${selectedImage === img
                                    ? "border-black"
                                    : "border-transparent"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{product.name}</h1>
                    <div className="flex items-center gap-2">
                        {renderStars(Math.round(product.averageRating || 0))}
                        <span className="text-sm text-gray-500">
                            ({product.numReviews || 0} reviews)
                        </span>
                    </div>
                    <p className="text-gray-500">{product.category?.name}</p>
                    <p className="text-gray-700">{product.description}</p>

                    {/* Price */}
                    <p className="font-bold text-2xl">
                        ₹{product.finalPrice}{" "}
                        {product.discount > 0 && (
                            <>
                                <span className="line-through text-gray-400 ml-2 text-lg">
                                    ₹{product.price}
                                </span>
                                <span className="text-gray-400 ml-2 text-lg">
                                    {product.discount}% off
                                </span>
                            </>

                        )}
                    </p>

                    {/* Stock & Tags */}
                    <p>
                        <span className="font-semibold">Stock:</span> {product.stock}
                    </p>
                    <p>
                        <span className="font-semibold">Tags:</span>{" "}
                        {product?.tags}
                    </p>

                    <div className="flex items-center gap-2">
                        <p>
                            <span className="font-semibold">quantity:</span>{" "}
                        </p>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            className="border w-20 text-center rounded"
                        />
                    </div>

                    {/* Size Selector */}
                    <div className="mt-2">
                        <label className="block mb-1 font-medium">Size</label>
                        <div className="flex gap-2">
                            {["S", "M", "L", "XL", "XXL"].map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-3 py-1 border rounded ${selectedSize === size
                                        ? "bg-black text-white"
                                        : "hover:bg-gray-200"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quantity + Buttons */}
                    <div className="flex items-center gap-4 mt-4">
                        <button
                            onClick={handleAddToCart}
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={handleAddToWishlist}
                            className="bg-orange-200 px-8 py-2 rounded hover:bg-gray-300 transition"
                        >
                            Wishlist
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Reviews</h2>

                {/* Review Form */}
                <form onSubmit={handleAddReview} className="space-y-3">
                    <div className="flex items-center gap-2">
                        <label>Rating:</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <span
                                    key={i}
                                    className={`cursor-pointer text-2xl ${i <= review.rating ? "text-yellow-500" : "text-gray-300"
                                        }`}
                                    onClick={() => setReview({ ...review, rating: i })}
                                >
                                    ★
                                </span>
                            ))}
                        </div>
                    </div>
                    <textarea
                        value={review.comment}
                        onChange={(e) =>
                            setReview({ ...review, comment: e.target.value })
                        }
                        placeholder="Write your review..."
                        className="w-full border-b"
                        required
                    ></textarea>
                    <button
                        type="submit"
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                    >
                        Submit Review
                    </button>
                </form>

                {/* Existing Reviews */}
                {product.reviews.length === 0 && <p className="text-red-300">No reviews yet</p>}

                {product.reviews
                    .slice(0, showAll ? product.reviews.length : 2)
                    .map((r) => (
                        <div key={r._id} className="border-t py-3 flex gap-3 items-start">
                            {/* User Image */}
                            <img
                                src={r.user?.avatar || "https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small_2x/Basic_Ui__28186_29.jpg"}
                                alt={r.user?.name}
                                className="w-10 h-10 border rounded-full object-cover"
                            />

                            <div>
                                <p className="font-semibold">{r.user?.name}</p>
                                <p className="flex">{renderStars(r.rating)}</p>
                                <p className="text-gray-600">{r.comment}</p>
                            </div>
                        </div>
                    ))}

                {/* Toggle Button */}
                {product.reviews.length > 2 && (
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="text-blue-600 hover:underline"
                    >
                        {showAll
                            ? "Show Less"
                            : `Show All Reviews (${product.reviews.length})`}
                    </button>
                )}
            </div>

            {/* Related Products */}
            {related?.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {related.map((p) => (
                            <Link
                                key={p._id}
                                to={`/products/${p._id}`}
                                className="border rounded-lg p-4 hover:shadow-lg transition"
                            >
                                <img
                                    src={p.images[0]}
                                    alt={p.name}
                                    className="w-full h-40 md:h-48 object-cover rounded"
                                />
                                <h3 className="mt-2 font-semibold">{p.name}</h3>
                                <p className="text-gray-500">{p.category?.name}</p>
                                <p className="mt-1 font-bold">₹{p.finalPrice}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;
