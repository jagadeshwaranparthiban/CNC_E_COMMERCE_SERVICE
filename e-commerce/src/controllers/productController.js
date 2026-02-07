const productService = require('../services/productService');
const AppError = require('../utils/AppError');

exports.createProduct = async (req, res, next) => {
    const product = await productService.createProduct(req.body);
    res.status(201).json({
        status: 'success',
        data: { product }
    });
};

exports.getAllProducts = async (req, res, next) => {
    try {
        const products = await productService.getAllProducts();
        res.status(200).json({
            status: 'success',
            results: products.length,
            data: { products }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
