import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, trim: true },
    },
    { timestamps: true }
);

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        brand: { type: String },
        price: { type: Number, required: true },
        finalPrice: { type: Number, required: true },
        discount: { type: Number, default: 0 },
        images: [{ type: String, required: true }],
        category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
        stock: { type: Number, default: 0 },
        tags: [{ type: String }],
        reviews: [reviewSchema],
        averageRating: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
