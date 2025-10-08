import express from "express";
import isAuth from "../middlewere/auth.middlewere.js";
import { upload } from "../middlewere/multer.js";
import { addProduct, addReview, deleteProduct, getProductById, getProducts, getTopCategories, getTopProduct, getTopProducts, updateProduct } from "../controllers/product.controlle.js";


const resRouter = express.Router();

resRouter.post('/', isAuth, upload.array('image', 5), addProduct)
resRouter.get('/', getProducts)
resRouter.get('/:id', getProductById)
resRouter.put('/:id', isAuth, upload.array('image', 5), updateProduct)
resRouter.delete('/:id', isAuth, deleteProduct)
resRouter.post("/:id/reviews", isAuth, addReview);
resRouter.get("/top/discount-rating", getTopProducts);
resRouter.get("/top/categories", getTopCategories);
resRouter.get("/top/brands", getTopProduct);

export default resRouter;