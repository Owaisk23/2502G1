import express from "express";
import productController from "../controller/productController.mjs";
import { upload } from "../cloudinaryConfig.mjs";
const productRouter = express.Router();

productRouter
    .get('/', productController.getProducts)
    // .post('/', upload.single('images'), productController.addProductWithImage)
    .post('/', upload.array('images'), productController.addProductWithImage)
    // .get('/:id', productController.getProductById)
    // .post('/', productController.create);

export default productRouter;