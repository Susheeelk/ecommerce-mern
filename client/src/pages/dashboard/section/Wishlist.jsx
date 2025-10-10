import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import { toast } from "react-toastify";
import { removeFromWishlist, clearWishlistForUser } from "../../../feature/wishlistSlice";
import { addToCart } from "../../../feature/cartSlice";

const WishlistPage = () => {
    const dispatch = useDispatch();
    const { wishlistItems } = useSelector((state) => state.wishlist);
    const { userData } = useSelector((state) => state.user);

    if (!userData) {
        return (
            <div className="min-h-screen pt-24 px-4 text-center text-red-500">
                Please login to see your wishlist.
            </div>
        );
    }

    const userWishlist = wishlistItems.filter((i) => i.userId === userData._id);

    const handleRemove = (id) => {
        dispatch(removeFromWishlist({ productId: id, userId: userData._id }));
        toast.error("Item removed from wishlist");
    };

    const handleAddToCart = (item) => {
        dispatch(addToCart({ product: item.product, quantity: 1, userId: userData._id }));
        dispatch(removeFromWishlist({ productId: item.product._id, userId: userData._id }));
        toast.success(`${item.product.name} added to cart`);
    };

    const handleClearWishlist = () => {
        dispatch(clearWishlistForUser(userData._id));
        toast.warn("Wishlist cleared");
    };

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-16 bg-gray-50">
            <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>

            {userWishlist.length === 0 ? (
                <p className="text-red-600">Your wishlist is empty.</p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Wishlist Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {userWishlist.map((item) => (
                            <div
                                key={item.product._id}
                                className="flex flex-col sm:flex-row items-center bg-white rounded-lg shadow p-4 gap-4"
                            >
                                <img
                                    src={item.product.images?.[0]}
                                    alt={item.product.name}
                                    className="w-24 h-24 object-cover rounded"
                                />
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-lg font-semibold">{item.product.name}</h3>
                                    <p className="text-orange-500 font-medium">₹{item.product.finalPrice}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        className="flex items-center gap-2 text-green-500 px-3 py-1 rounded hover:bg-green-600 transition"
                                        onClick={() => handleAddToCart(item)}
                                    >
                                        <FiShoppingCart />
                                    </button>

                                    <button
                                        className="flex items-center gap-2 text-red-500 hover:text-red-700"
                                        onClick={() => handleRemove(item.product._id)}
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
                            <span>{userWishlist.length}</span>
                        </div>

                        <button
                            onClick={handleClearWishlist}
                            className="w-full mt-3 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
                            disabled={userWishlist.length === 0}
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
