const express = require("express");

const {
  createProduct,
  getProduct,
  updateProduct,
  deleteUserProduct,
  getAllProduct,
} = require("../controller/product.controller");
const { productSchema } = require("../middleware/validation.middleware");
const validate = require("../middleware/validate.middleware");
const protect = require("../middleware/auth.middleware");

const router = express.Router();

// Create product
router.post("/add", protect, validate(productSchema), createProduct);

// Get single product
router.get("/get/:id", protect, validate(productSchema), getProduct);
router.get("/getall",protect,validate(productSchema),getAllProduct);
// Update product
router.patch("/update/:id", protect, validate(productSchema), updateProduct);

// Delete product
router.delete("/delete/:id", protect,validate(productSchema),deleteUserProduct,);

module.exports = router;
