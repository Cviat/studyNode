const express = require('express');
const userController = require('../controllers/user.controller');

// Routes layer: только декларация маршрутов и привязка к контроллерам.
const router = express.Router();

router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.delete('/:id', userController.deleteUser);
router.get('/:id/orders', userController.getUserOrders);
router.get('/:id/total', userController.getUserTotal);

module.exports = router;
