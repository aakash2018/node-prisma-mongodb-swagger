const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail } = require('../models/userModel');
const { asyncHandler, APIError } = require('../middleware/errorHandler');
const prisma = require('./../db/prismaClient');
const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
const generateTokens = async (user) => {

  const accessToken = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    REFRESH_TOKEN_SECRET,
    { expiresIn: '7d' }
  );

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  });

  return { accessToken, refreshToken };
};

// 🟢 Signup
const registerUser = asyncHandler(async (req, res) => {
  const { firstname, lastname, email, phone, password, role } = req.body;

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser({
    firstname,
    lastname,
    email,
    phone,
    password: hashedPassword,
    role: role || 'USER',
  });

  // const tokens = await generateTokens(user);
  // res.status(201).json({
  //   message: 'User registered successfully', user: user, ...tokens
  // });

  res.status(201).json({
    message: 'User registered successfully', user: user, ...tokens
  });
});

// 🔐 Login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await getUserByEmail(email);
  if (!user) return res.status(400).json({ error: 'User not found' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const tokens = await generateTokens(user);
  res.status(200).json({ user, ...tokens });
};

// refresh access token
const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.sendStatus(401);

  const tokenInDb = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
  if (!tokenInDb) return res.sendStatus(403);

  try {
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.id } });

    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ accessToken });
  } catch (err) {
    res.sendStatus(403);
  }
};

const logoutUser = async (req, res) => {
  const { refreshToken } = req.body;
  await prisma.refreshToken.delete({ where: { token: refreshToken } });
  res.sendStatus(204); // No content
};

module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser
};