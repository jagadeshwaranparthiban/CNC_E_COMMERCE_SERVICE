const prisma = require('../config/db');
const AppError = require('../utils/AppError');

class ProductRepository {
    async create(data) {
        return await prisma.product.create({
            data
        });
    }

    async findAll() {
        return await prisma.product.findMany();
    }

    async findById(id) {
        return await prisma.product.findUnique({
            where: { id: parseInt(id) }
        });
    }

    async updateStock(id, quantity) {
        const product = await this.findById(id);
        if (!product) {
            throw new AppError('Product not found', 404);
        }
        
        if (quantity < 0) {
            throw new AppError('Stock quantity cannot be negative', 400);
        }
        
        return await prisma.product.update({
            where: { id: parseInt(id) },
            data: { stock_quantity: quantity }
        });
    }
}

module.exports = new ProductRepository();
