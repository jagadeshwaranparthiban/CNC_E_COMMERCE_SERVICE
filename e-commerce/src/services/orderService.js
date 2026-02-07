const orderRepository = require('../repositories/orderRepository');
const productRepository = require('../repositories/productRepository');
const AppError = require('../utils/AppError');

class OrderService {
    async createOrder(userId, items) {
        for (const item of items) {
            const product = await productRepository.findById(item.product_id);
            if (!product) {
                throw new AppError(`Product ${item.product_id} not found`, 404);
            }
            if (product.stock_quantity < item.quantity) {
                throw new AppError(`Not enough stock for product ${product.id}`, 400);
            }
        }

        const orderData = {
            user_id: userId,
            status: 'CREATED',
            total_amount: 0 
        };

        const newOrder = await orderRepository.create(orderData, items);
        return newOrder;
    }

    async calculateTotal(orderId) {
        const order = await orderRepository.findById(orderId);
        if (!order) throw new AppError('Order not found', 404);

        let total = 0;
        
        for (const item of order.items) {
            const itemPrice = item.price || (await productRepository.findById(item.product_id)).price;
            total += itemPrice * item.quantity;
        }

        const updatedOrder = await orderRepository.update(orderId, { total_amount: total });
        return updatedOrder;
    }

    async confirmOrder(orderId) {
        const order = await orderRepository.findById(orderId);
        if (!order) throw new AppError('Order not found', 404);

        if (order.status === 'CONFIRMED') {
            throw new AppError('Order already confirmed', 400);
        }

        if (order.status === 'CANCELLED' || order.status === 'COMPLETED') {
            throw new AppError(`Cannot confirm ${order.status} order`, 400);
        }

        for (const item of order.items) {
            const product = await productRepository.findById(item.product_id);

            if (product.stock_quantity < item.quantity) {
                throw new AppError(`Not enough stock for product ${product.id}`, 400);
            }

            await productRepository.updateStock(product.id, product.stock_quantity - item.quantity);
        }

        const updatedOrder = await orderRepository.updateStatus(orderId, 'CONFIRMED');
        return updatedOrder;
    }

    async cancelOrder(orderId) {
        const order = await orderRepository.findById(orderId);
        if (!order) throw new AppError('Order not found', 404);

        if (order.status === 'COMPLETED' || order.status === 'DELIVERED') {
            throw new AppError(`Cannot cancel ${order.status} order`, 400);
        }

        if (order.status === 'CONFIRMED') {
            for (const item of order.items) {
                const product = await productRepository.findById(item.product_id);
                if (product) {
                    await productRepository.updateStock(product.id, product.stock_quantity + item.quantity);
                }
            }
        }

        if (order.status !== 'CANCELLED') {
            return await orderRepository.updateStatus(orderId, 'CANCELLED');
        }
        
        return order;
    }
}

module.exports = new OrderService();
