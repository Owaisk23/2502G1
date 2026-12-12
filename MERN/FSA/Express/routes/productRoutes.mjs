import express from "express";
import productController from "../controller/productController.mjs";
import { upload } from "../cloudinaryConfig.mjs";
import userController from "../controller/userController.mjs";
const productRouter = express.Router();

productRouter
    .get('/', userController.auth, productController.getProducts)
    //               middleware
    // .post('/', upload.single('images'), productController.addProductWithImage)
    .post('/', upload.array('images'), productController.addProductWithImage)
    // .get('/:id', productController.getProductById)
    // .post('/', productController.create);

export default productRouter;