const express = require('express');
const productController = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
    .get(productController.getAllProducts)
    .post(protect, productController.createProduct);

module.exports = router;
