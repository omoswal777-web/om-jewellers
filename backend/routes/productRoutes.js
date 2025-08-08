// backend/routes/productRoutes.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const Product = require("../models/Product");

const router = express.Router();

// Setup multer for image upload
const storage = multer.diskStorage({  
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// @GET - Products by Category
router.get("/category/:cat", async (req, res) => {
  const products = await Product.find({ category: req.params.cat });
  res.json(products);
});


// POST a new product
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const image = req.file.filename;

    const product = new Product({ name, price, image });
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: "Failed to add product" });
  }
});

module.exports = router;
