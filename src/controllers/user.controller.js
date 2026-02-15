const userService = require('../services/user.service');

// Controller layer: только HTTP-уровень (req/res/status), без бизнес-логики.
async function getUsers(req, res, next) {
  try {
    const users = await userService.getUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user = await userService.getUserById(id);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const createdUser = await userService.createUser(req.body);
    res.status(201).json(createdUser);
  } catch (error) {
    next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    await userService.deleteUser(id);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
}

async function getUserOrders(req, res, next) {
  try {
    const id = Number(req.params.id);
    const orders = await userService.getOrdersByUserId(id);
    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
}

async function getUserTotal(req, res, next) {
  try {
    const id = Number(req.params.id);
    const total = await userService.getUserTotal(id);
    res.status(200).json({ userId: id, total });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  deleteUser,
  getUserOrders,
  getUserTotal
};
