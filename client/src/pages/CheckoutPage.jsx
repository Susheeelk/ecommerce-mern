import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { clearCart } from "../feature/cartSlice";
import { toast } from "react-toastify";

const CheckoutPage = () => {
    const { cartItems } = useSelector((state) => state.cart);
    // eslint-disable-next-line no-unused-vars
    const { userData } = useSelector((state) => state.user);
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState("COD");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // ✅ Calculate total
    const totalAmount = cartItems.reduce(
        (acc, item) => acc + item.quantity * item.product.finalPrice,
        0
    );

    // ✅ Fetch addresses from backend
    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const { data } = await api.get("/address", { withCredentials: true });
                setAddresses(data);
            } catch (error) {
                console.error("Failed to fetch addresses", error);
            }
        };
        fetchAddresses();
    }, []);

    const handlePlaceOrder = async () => {
        if (!selectedAddressId) {
            toast.error("Please select an address");
            return;
        }

        try {
            const payload = {
                items: cartItems.map((item) => ({
                    product: item.product._id,
                    quantity: item.quantity,
                    price: item.product.price,
                    discount: 0,
                    finalPrice: item.product.finalPrice, // same as price for now
                })),
                address: selectedAddressId,
                paymentMethod: selectedPayment,
                deliveryCharge: 0,
            };

            const { data } = await api.post("/orders", payload, { withCredentials: true });

            if (selectedPayment === "COD") {
                dispatch(clearCart(userData._id));
                navigate("/order-success");
            } else if (selectedPayment === "Online" && data.redirectUrl) {
                window.location.href = data.redirectUrl;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to place order");
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-10">
            <h1 className="text-2xl font-bold mb-6">Checkout</h1>

            {/* Address Selection */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-lg font-semibold mb-2">Select Delivery Address</h2>
                {addresses.length > 0 ? (
                    addresses.map((addr) => (
                        <label
                            key={addr._id}
                            className="flex items-center gap-3 border p-3 rounded cursor-pointer mb-2"
                        >
                            <input
                                type="radio"
                                name="address"
                                value={addr._id}
                                checked={selectedAddressId === addr._id}
                                onChange={() => setSelectedAddressId(addr._id)}
                            />
                            <span>
                                {addr.house}, {addr.area}, {addr.landmark},{" "}
                                {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                            </span>
                        </label>
                    ))
                ) : (
                    <p>No saved addresses. Please add one in Profile.</p>
                )}
            </div>

            {/* Payment Section */}
            <div className="bg-white p-6 rounded-lg shadow space-y-4 mb-6">
                <h2 className="text-lg font-semibold mb-2">Payment Method</h2>

                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        type="radio"
                        name="payment"
                        value="COD"
                        checked={selectedPayment === "COD"}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                    />
                    Cash on Delivery
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        type="radio"
                        name="payment"
                        value="Online"
                        checked={selectedPayment === "Online"}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                    />
                    Debit / Credit Card
                </label>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-2">Order Summary</h2>
                <ul className="divide-y">
                    {cartItems.map((item) => (
                        <li key={item.product._id} className="flex justify-between py-2">
                            <span>
                                {item.product.name} × {item.quantity}
                            </span>
                            <span>₹{item.product.finalPrice * item.quantity}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex justify-between font-bold mt-4">
                    <span>Total</span>
                    <span>₹{totalAmount}</span>
                </div>
            </div>

            {/* Place Order Button */}
            <button
                onClick={handlePlaceOrder}
                className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
                Place Order
            </button>
        </div>
    );
};

export default CheckoutPage;
