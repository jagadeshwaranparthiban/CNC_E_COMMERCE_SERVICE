const productRepository = require('../repositories/productRepository');

class ProductService {
    async createProduct(data) {
        if (!data.price || data.price <= 0) {
            throw new Error('Price must be a positive number');
        }
        return await productRepository.create(data);
    }

    async getAllProducts() {
        return await productRepository.findAll();
    }

    async getProduct(id) {
        return await productRepository.findById(id);
    }

    async updateStock(id, quantity) {
        return await productRepository.updateStock(id, quantity);
    }
}

module.exports = new ProductService();
