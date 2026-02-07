const orderService = require('../services/orderService');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

exports.createOrder = asyncHandler(async (req, res, next) => {
    const userId = req.user.id; 
    const { items } = req.body;

    if (!items || items.length === 0) {
        return next(new AppError('Order must have items', 400));
    }

    const order = await orderService.createOrder(userId, items);

    res.status(201).json({
        status: 'success',
        data: { order }
    });
});

exports.addToOrder = asyncHandler(async (req, res, next) => {
    res.status(200).json({ message: "Work in progress" });
});

exports.confirmOrder = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const order = orderService.confirmOrder(id);

    res.status(200).json({
        status: 'success',
        message: 'Order confirmed'
    });
});

exports.cancelOrder = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const order = await orderService.cancelOrder(id);

    res.status(200).json({
        status: 'success',
        data: { order }
    });
});

exports.getOrder = asyncHandler(async (req, res, next) => {
    const { orderRepository } = require('../repositories/orderRepository');
    const order = await orderRepository.findById(req.params.id);
    
    if (!order) {
        return next(new AppError('Order not found', 404));
    }

    res.status(200).json({
        status: 'success',
        data: { order }
    });
});
