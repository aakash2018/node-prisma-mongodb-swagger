const express = require('express');
const { asyncHandler, APIError } = require('../middleware/errorHandler');
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../models/userModel.js');
const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management APIs
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstname, lastname, email, phone]
 *             properties:
 *               firstname: { type: string }
 *               lastname: { type: string }
 *               email: { type: string }
 *               address: { type: string }
 *               phone: { type: string }
 *               dateofbirth: { type: string, format: date }
 *     responses:
 *       200:
 *         description: User created successfully
 *       500:
 *         description: Server error
 */

router.post('/users', asyncHandler(async (req, res) => {
  const { firstname, lastname, email, address, phone, dateofbirth } = req.body;
  try {
    const user = await createUser({ firstname, lastname, email, address, phone, dateofbirth });
    res.json(user);
  } catch (err) {
    throw new APIError(err.message, 500);
    // res.status(500).json({ error: err.message });
  }
}));

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users
 *       500:
 *         description: Server error
 */

router.get('/users', asyncHandler(async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (err) {
    throw new APIError(err.message, 500);
    // res.status(500).json({ error: err.message });
  }
}));

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User found
 *       500:
 *         description: Server error
 */
router.get('/users/:id', asyncHandler(async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    throw new APIError(err.message, 500);
  }
}));

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update a user by ID
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstname: { type: string }
 *               lastname: { type: string }
 *               email: { type: string }
 *               address: { type: string }
 *               phone: { type: string }
 *               dateofbirth: { type: string, format: date }
 *     responses:
 *       200:
 *         description: User updated
 *       500:
 *         description: Server error
 */

router.put('/users/:id', asyncHandler(async (req, res) => {
  try {
    const user = await updateUser(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    throw new APIError(err.message, 500);
  }
}));

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags: [Users]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: User deleted
 *       500:
 *         description: Server error
 */
router.delete('/users/:id', asyncHandler(async (req, res) => {
  try {
    await deleteUser(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    throw new APIError(err.message, 500);
  }
}));


module.exports = router;