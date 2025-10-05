import Stripe from "stripe";

import Order from "../models/order.model.js";
import Product from "../models/restaurent.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Create Order
export const createOrder = async (req, res) => {
    try {
        const { items, address, paymentMethod, couponCode, deliveryCharge = 0 } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items in order" });
        }

        // ✅ Calculate pricing
        let subTotal = 0;
        let discountTotal = 0;
        const populatedItems = [];

        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product || !product.isActive) {
                return res.status(400).json({ message: "Invalid product in order" });
            }

            const price = product.price;
            const discount = Product.discount || 0; // %
            const finalPrice = Math.round(price - (price * discount) / 100);

            subTotal += finalPrice * item.quantity;
            discountTotal += (price - finalPrice) * item.quantity;

            populatedItems.push({
                product: product._id,
                quantity: item.quantity,
                price,
                discount,
                finalPrice,
            });
        }

        // ✅ Coupon (example: 10% OFF)
        let couponDiscount = 0;
        if (couponCode === "SALE10") {
            couponDiscount = Math.round((subTotal * 10) / 100);
        }

        const totalAmount = subTotal + deliveryCharge - couponDiscount;

        // ✅ COD case
        if (paymentMethod === "COD") {
            const order = new Order({
                user: req.userId,
                items: populatedItems,
                address,
                subTotal,
                discountTotal,
                deliveryCharge,
                couponCode,
                couponDiscount,
                totalAmount,
                status: "Pending",
                paymentMethod: "COD",
                paymentStatus: "Pending",
            });

            const saved = await order.save();
            return res.status(201).json({
                order: saved,
                redirectUrl: `${process.env.CLIENT_URL}/order-success`,
            });
        }

        // ✅ Online (Stripe)
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: populatedItems.map((i) => ({
                price_data: {
                    currency: "inr",
                    product_data: { name: `Product ${i.product}` },
                    unit_amount: i.finalPrice * 100, // paise
                },
                quantity: i.quantity,
            })),
            mode: "payment",
            success_url: `${process.env.CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/checkout`,
        });

        // Save order in DB
        const order = new Order({
            user: req.userId,
            items: populatedItems,
            address,
            subTotal,
            discountTotal,
            deliveryCharge,
            couponCode,
            couponDiscount,
            totalAmount,
            status: "Pending",
            paymentMethod: "Online",
            paymentStatus: "Pending",
            paymentIntentId: session.id,
        });

        const saved = await order.save();

        res.status(201).json({ redirectUrl: session.url, order: saved });
    } catch (error) {
        console.error("Create order error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ✅ Verify Stripe Payment
export const verifyPayment = async (req, res) => {
    try {
        const { sessionId } = req.body;
        if (!sessionId) {
            return res.status(400).json({ success: false, message: "Session ID is required" });
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId);

        if (session.payment_status === "paid") {
            const order = await Order.findOne({ paymentIntentId: sessionId });
            if (!order) {
                return res.status(404).json({ success: false, message: "Order not found" });
            }

            order.paymentStatus = "Paid";
            order.status = "Processing";
            order.statusUpdates.push({ status: "Paid" });
            await order.save();

            return res.json({ success: true, message: "Payment verified & order updated" });
        }

        res.json({ success: false, message: "Payment not completed" });
    } catch (error) {
        console.error("Payment verification error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Get My Orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.userId })
            .populate("items.product", "name price discount images")
            .populate("address");
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// ✅ Get All Orders (Admin)
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product", "name price discount images")
            .populate("address");
        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Update Order Status (Admin)
export const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        if (req.body.status) {
            order.status = req.body.status;
            order.statusUpdates.push({ status: req.body.status });
        }
        if (req.body.paymentStatus) order.paymentStatus = req.body.paymentStatus;

        const updated = await order.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// ✅ Delete Order (Admin)
export const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findById(id);
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        await order.deleteOne();

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
        });
    } catch (error) {
        console.error("Delete order error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
