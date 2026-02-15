const orderService = require('../services/order.service');

// Controller layer: преобразование HTTP-запроса в вызов service.
async function getOrders(req, res, next) {
  try {
    const orders = await orderService.getOrders();
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
}

async function createOrder(req, res, next) {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getOrders,
  createOrder
};
