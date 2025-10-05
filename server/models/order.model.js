import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

        // Items in Order
        items: [
            {
                product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
                quantity: { type: Number, required: true, default: 1 },

                // Price tracking at time of purchase (so future price changes don’t affect old orders)
                price: { type: Number, required: true },          // original price
                discount: { type: Number, default: 0 },           // % discount at purchase
                finalPrice: { type: Number, required: true },     // price after discount
            },
        ],

        // Address
        address: { type: mongoose.Schema.Types.ObjectId, ref: "Address", required: true },

        // Pricing summary
        subTotal: { type: Number, required: true },       // sum of item.finalPrice * qty
        discountTotal: { type: Number, default: 0 },      // total discount applied
        deliveryCharge: { type: Number, default: 0 },
        totalAmount: { type: Number, required: true },    // final payable amount

        // Coupon / Offers
        couponCode: { type: String },
        couponDiscount: { type: Number, default: 0 },

        // Order Status
        status: {
            type: String,
            enum: ["Pending", "Paid", "Processing", "Shipped", "OutForDelivery", "Delivered", "Cancelled"],
            default: "Pending",
        },

        statusUpdates: [
            {
                status: {
                    type: String,
                    enum: ["Pending", "Paid", "Processing", "Shipped", "OutForDelivery", "Delivered", "Cancelled"],
                },
                updatedAt: { type: Date, default: Date.now },
            },
        ],

        // Payment
        paymentMethod: {
            type: String,
            enum: ["COD", "Online"],
            required: true,
        },
        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Failed", "Refunded"],
            default: "Pending",
        },
        paymentIntentId: { type: String }, // Razorpay / Stripe / PayPal etc.

        // Delivery Tracking
        deliveryDate: { type: Date },   // Expected delivery
        deliveredAt: { type: Date },    // Actual delivery

        // Soft delete
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
