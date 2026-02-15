// Data layer: имитация БД в памяти приложения.
const db = {
  users: [],
  orders: [],
  counters: {
    userId: 1,
    orderId: 1
  }
};

module.exports = db;
