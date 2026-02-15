const orderRepository = require('../repositories/order.repository');
const userRepository = require('../repositories/user.repository');
const { AppError } = require('../middlewares/error.middleware');

// Service layer: проверка правил создания/чтения заказов.
async function getOrders() {
  return orderRepository.findAll();
}

async function createOrder(payload) {
  const userId = Number(payload?.userId);
  const price = Number(payload?.price);

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError('Field "userId" must be a positive integer', 400);
  }

  if (!Number.isFinite(price) || price <= 0) {
    throw new AppError('Order price must be greater than 0', 400);
  }

  const user = await userRepository.findById(userId);
  if (!user) {
    throw new AppError('Cannot create order: user does not exist', 400);
  }

  return orderRepository.create({ userId, price });
}

module.exports = {
  getOrders,
  createOrder
};
