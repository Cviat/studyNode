const express = require('express');
const orderController = require('../controllers/order.controller');

// Routes layer: endpoints для orders.
const router = express.Router();

router.get('/', orderController.getOrders);
router.post('/', orderController.createOrder);

module.exports = router;
