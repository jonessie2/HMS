import express from "express";
import {createProduct,getProducts} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/products", createProduct);
productRouter.get("/products", getProducts);

export default productRouter;