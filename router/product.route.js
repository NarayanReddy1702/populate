import { Router } from "express";
import { addProduct, createProduct, getAllProducts, doLike } from "../controller/product.controller.js";
import multer from "multer";
import { authMiddleware } from "../middleware/auth.middleware.js";

const storage = multer.memoryStorage()
const upload = multer({storage:storage})

const productRoute = Router()
productRoute.post("/create",upload.single("image"),authMiddleware,createProduct)
productRoute.put("/addCard",authMiddleware,addProduct)
productRoute.get("/allProduct",authMiddleware,getAllProducts)
productRoute.put("/doLike",authMiddleware,doLike)


export default productRoute