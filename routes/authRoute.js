const express = require('express');
const { registerUser, loginUser, refreshAccessToken, logoutUser } = require('../auth/authController');

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication ,Token and Logout APIs
 */
/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstname
 *               - lastname
 *               - email
 *               - phone
 *               - password
 *             properties:
 *               firstname:
 *                 type: string
 *                 example: Aakash
 *               lastname:
 *                 type: string
 *                 example: Prajapat
 *               email:
 *                 type: string
 *                 example: aakash@example.com
 *               phone:
 *                 type: string
 *                 example: "9999999999"
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Email already exists
 */
router.post('/register', registerUser);
/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: aakash@example.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     email:
 *                       type: string
 *                     role:
 *                       type: string
 *       400:
 *         description: User not found
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', loginUser);
/**
 * @swagger
 * /refresh:
 *   post:
 *     summary: Refresh a new access token using a valid refresh token
 *     tags: [Auth]
 *     requestBody:
 *       description: Provide a valid refresh token
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: your_refresh_token_here
 *     responses:
 *       200:
 *         description: New access token generated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *       401:
 *         description: Invalid or expired refresh token
 *       500:
 *         description: Server error
 */
router.post('/refresh', refreshAccessToken);
/**
 * @swagger
 * /logout:
 *   post:
 *     summary: Logout a user by invalidating the refresh token
 *     tags: [Auth]
 *     requestBody:
 *       description: Provide the refresh token to invalidate
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: your_refresh_token_here
 *     responses:
 *       200:
 *         description: User logged out successfully
 *       401:
 *         description: Invalid token
 *       500:
 *         description: Server error
 */
router.post('/logout', logoutUser);

module.exports = router;