import uploadOnCloudinary from "../config/cloudinary.js";
import Product from "../models/restaurent.model.js";
import Category from "../models/category.model.js"; // make sure this exists

// Add Product
export const addProduct = async (req, res) => {
    try {
        const { name, description, price, discount, category, tags, stock, brand } = req.body;

        if (!name || !price || !category) {
            return res.status(400).json({ success: false, message: "Name, price, category required" });
        }

        let images = [];
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await uploadOnCloudinary(file.path);
                if (result) images.push(result);
            }
        }

        const product = await Product.create({
            name,
            description: description || "",
            price: Number(price),
            discount: Number(discount || 0),
            finalPrice: Number(price) - (Number(price) * Number(discount || 0)) / 100,
            category,
            tags: tags ? (Array.isArray(tags) ? tags : [tags]) : [],
            stock: Number(stock || 0),
            brand: brand || "",
            images,
            user: req.userId,
        });

        res.status(201).json({ success: true, message: "Product created", product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Product
export const updateProduct = async (req, res) => {
    try {
        const { name, description, price, discount, category, tags, stock, brand } = req.body;

        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });

        if (req.files && req.files.length > 0) {
            let images = [];
            for (const file of req.files) {
                const result = await uploadOnCloudinary(file.path);
                if (result) images.push(result);
            }
            product.images = images;
        }

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price ? Number(price) : product.price;
        product.discount = discount !== undefined ? Number(discount) : product.discount;
        product.finalPrice = product.price - (product.price * product.discount) / 100;
        product.category = category || product.category;
        product.tags = tags || product.tags;
        product.stock = stock !== undefined ? Number(stock) : product.stock;
        product.brand = brand || product.brand;

        await product.save();
        res.json({ success: true, message: "Product updated", product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({ isActive: true })
            .populate("category", "name")
            .sort({ createdAt: -1 });

        res.json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Single Product + Related Products
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("category", "name")
            .populate("reviews.user", "name");

        if (!product) return res.status(404).json({ success: false, message: "Product not found" });

        // Related Products: same category OR overlapping tags, excluding itself
        const related = await Product.find({
            _id: { $ne: product._id },
            isActive: true,
            $or: [
                { tags: { $in: product.tags } },
                { category: product.category._id },
            ],
        })
            .limit(6)
            .sort({ createdAt: -1 })
            .populate("category", "name");

        res.json({ success: true, product, related });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Soft Delete Product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });

        product.isActive = false;
        await product.save();

        res.json({ success: true, message: "Product deactivated" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add Review
export const addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: "Product not found" });

        product.reviews.push({ user: req.userId, rating, comment });

        // Update average rating
        const total = product.reviews.reduce((acc, r) => acc + r.rating, 0);
        product.averageRating = total / product.reviews.length;
        product.numReviews = product.reviews.length;

        await product.save();

        res.json({ success: true, message: "Review added", product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Top Products
export const getTopProducts = async (req, res) => {
    try {
        const products = await Product.find({ tags: "top product" })
            .sort({ discount: -1, averageRating: -1, createdAt: -1 })
            .limit(10)
            .populate("category", "name");

        res.json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Top Categories
export const getTopCategories = async (req, res) => {
    try {
        // Step 1: Get top category IDs by product count
        const topCategoriesAgg = await Product.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: "$category", total: { $sum: 1 } } },
            { $sort: { total: -1 } },
            { $limit: 5 }
        ]);

        const topCategoryIds = topCategoriesAgg.map(c => c._id);

        // Step 2: Get category details and products
        const categories = await Category.find({ _id: { $in: topCategoryIds } }).lean();

        // Step 3: Attach products to each category
        const categoriesWithProducts = await Promise.all(categories.map(async (cat) => {
            const products = await Product.find({ category: cat._id, isActive: true }).lean();
            return {
                ...cat,
                total: products.length,
                products
            };
        }));

        res.json({ success: true, categories: categoriesWithProducts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getTopProduct = async (req, res) => {
    try {
        const products = await Product.find({ tags: "top brands" })
            .sort({ discount: -1, averageRating: -1, createdAt: -1 })
            .limit(10)
            .populate("category", "name");

        res.json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};