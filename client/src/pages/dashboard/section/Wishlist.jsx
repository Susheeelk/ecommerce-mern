import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist, clearWishlist } from "../../../feature/wishlistSlice";
import { addToCart } from "../../../feature/cartSlice";
import { toast } from "react-toastify";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";

const WishlistPage = () => {
    const dispatch = useDispatch();
    const { wishlistItems } = useSelector((state) => state.wishlist);

    const handleRemove = (id) => {
        const item = wishlistItems.find((i) => i._id === id);
        dispatch(removeFromWishlist(id));
        toast.error(`${item?.name} removed from wishlist`);
    };

    const handleAddToCart = (item) => {
        dispatch(addToCart({ product: item, quantity: 1 }));
        dispatch(removeFromWishlist(item._id)); // wishlist से हटाना optional है
        toast.success(`${item.name} added to cart`);
    };

    const handleClearWishlist = () => {
        dispatch(clearWishlist());
        toast.warn("Wishlist cleared");
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-16 bg-gray-50">
            <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>

            {wishlistItems.length === 0 ? (
                <p className="text-red-600">Your wishlist is empty.</p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Wishlist Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {wishlistItems.map((item) => (
                            <div
                                key={item._id}
                                className="flex flex-col sm:flex-row items-center bg-white rounded-lg shadow p-4 gap-4"
                            >
                                <img
                                    src={item.images?.[0]}
                                    alt={item.name}
                                    className="w-24 h-24 object-cover rounded"
                                />
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-lg font-semibold">{item.name}</h3>
                                    <p className="text-orange-500 font-medium">₹{item.finalPrice}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        className="flex items-center gap-2  text-green-500 px-3 py-1 rounded hover:bg-green-600 transition"
                                        onClick={() => handleAddToCart(item)}
                                    >
                                        <FiShoppingCart />
                                    </button>

                                    <button
                                        className="flex items-center gap-2 text-red-500 hover:text-red-700"
                                        onClick={() => handleRemove(item._id)}
                                    >
                                        <FiTrash2 />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Wishlist Summary */}
                    <div className="bg-white rounded-lg shadow p-6 h-fit">
                        <h2 className="text-lg font-semibold mb-4">Wishlist Summary</h2>
                        <div className="flex justify-between text-gray-600 mb-2">
                            <span>Items:</span>
                            <span>{wishlistItems.length}</span>
                        </div>

                        <button
                            onClick={handleClearWishlist}
                            className="w-full mt-3 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
                            disabled={wishlistItems.length === 0}
                        >
                            Clear Wishlist
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WishlistPage;
