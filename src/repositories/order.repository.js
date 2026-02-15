const db = require('../data/db');

// Repository layer: операции с orders в памяти.
async function findAll() {
  return [...db.orders];
}

async function findByUserId(userId) {
  return db.orders.filter((order) => order.userId === userId);
}

async function create(orderData) {
  const newOrder = {
    id: db.counters.orderId++,
    userId: orderData.userId,
    price: orderData.price
  };

  db.orders.push(newOrder);
  return newOrder;
}

async function deleteByUserId(userId) {
  const initialLength = db.orders.length;
  db.orders = db.orders.filter((order) => order.userId !== userId);
  return initialLength - db.orders.length;
}

module.exports = {
  findAll,
  findByUserId,
  create,
  deleteByUserId
};
