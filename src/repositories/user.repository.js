const db = require('../data/db');

// Repository layer: только доступ к данным, без бизнес-логики.
async function findAll() {
  return [...db.users];
}

async function findById(id) {
  return db.users.find((user) => user.id === id) || null;
}

async function create(userData) {
  const newUser = {
    id: db.counters.userId++,
    name: userData.name
  };

  db.users.push(newUser);
  return newUser;
}

async function deleteById(id) {
  const index = db.users.findIndex((user) => user.id === id);
  if (index === -1) {
    return false;
  }

  db.users.splice(index, 1);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  deleteById
};
