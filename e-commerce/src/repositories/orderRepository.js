const prisma = require('../config/db');

class OrderRepository {
    async create(orderData, itemsData) {
        const order = await prisma.order.create({
            data: orderData
        });

        if (itemsData && itemsData.length > 0) {
            await Promise.all(itemsData.map(item =>
                prisma.orderItem.create({
                    data: {
                        order_id: order.id,
                        ...item
                    }
                })
            ));
        }

        return order;
    }

    async findById(id) {
        return await prisma.order.findUnique({
            where: { id: parseInt(id) },
            include: { items: true }
        });
    }

    async updateStatus(id, status) {
        return await prisma.order.update({
            where: { id: parseInt(id) },
            data: { status }
        });
    }

    async update(id, data) {
        return await prisma.order.update({
            where: { id: parseInt(id) },
            data
        });
    }
}

module.exports = new OrderRepository();
