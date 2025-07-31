const prisma = require('../db/prismaClient');


// 🟢 Create user
const createUser = async (userData) => {
  return await prisma.user.create({ data: userData });
};

// 🔵 Get all users
const getAllUsers = async () => {
  return await prisma.user.findMany();
};

// 🟡 Get user by ID
const getUserById = async (id) => {
  return await prisma.user.findUnique({ where: { id } });
};

// 🟠 Update user
const updateUser = async (id, updatedData) => {
  return await prisma.user.update({
    where: { id },
    data: updatedData,
  });
};

// 🔴 Delete user
const deleteUser = async (id) => {
  return await prisma.user.delete({ where: { id } });
};

// Get User BY Email
const getUserByEmail = async (email) => {
  return await prisma.user.findUnique({ where: { email } });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByEmail
}