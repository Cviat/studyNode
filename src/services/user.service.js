const userRepository = require('../repositories/user.repository');
const orderRepository = require('../repositories/order.repository');
const { AppError } = require('../middlewares/error.middleware');

// Service layer: бизнес-правила и оркестрация репозиториев.
async function getUsers() {
  return userRepository.findAll();
}

async function getUserById(id) {
  const user = await userRepository.findById(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
}

async function createUser(payload) {
  const name = payload?.name?.trim();
  if (!name) {
    throw new AppError('Field "name" is required', 400);
  }

  return userRepository.create({ name });
}

async function deleteUser(id) {
  const user = await userRepository.findById(id);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  await orderRepository.deleteByUserId(id);
  await userRepository.deleteById(id);
}

async function getOrdersByUserId(id) {
  await getUserById(id);
  return orderRepository.findByUserId(id);
}

async function getUserTotal(id) {
  const orders = await getOrdersByUserId(id);
  return orders.reduce((sum, order) => sum + order.price, 0);
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  deleteUser,
  getOrdersByUserId,
  getUserTotal
};
