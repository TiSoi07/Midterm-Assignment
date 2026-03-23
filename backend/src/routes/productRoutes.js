import express from "express";
import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  searchProductController
} from "../controllers/productController.js";

const router = express.Router();

router.post("/", createProductController);
router.get("/search", searchProductController);  // << đặt trước /:id
router.get("/", getAllProductsController);
router.get("/:id", getProductByIdController);
router.put("/:id", updateProductController);
router.delete("/:id", deleteProductController);

export default router;