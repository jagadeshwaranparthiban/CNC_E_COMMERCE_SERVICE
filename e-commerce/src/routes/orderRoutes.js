const express = require('express');
const orderController = require('../controllers/orderController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', orderController.createOrder);
router.get('/:id', orderController.getOrder);
router.post('/:id/confirm', orderController.confirmOrder);
router.post('/:id/cancel', orderController.cancelOrder);

module.exports = router;
