const User = require('../models/user.model');

const {redis}=require('../config/redis')
const BlacklistToken = require('../models/blacklistToken.model');
const jwt = require('jsonwebtoken');
const { userRegisterService, userLoginService } = require('../services/user.service');

module.exports.userRegister = async (req, res, next) => {
  try {
    const { phoneNumber, password, referredBy } = req.body;
    const newUser = await userRegisterService({ phoneNumber, password, referredBy });

    const accessToken = newUser.generateAccessToken();
    const refreshToken = newUser.generateRefreshToken();

    await redis.set(`refreshToken:${newUser._id}`, refreshToken, 'EX', 7 * 24 * 60 * 60);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({ message: "User registered successfully", accessToken });
  } catch (error) {
    next(error);
  }
};

module.exports.userLogin = async (req, res, next) => {
  try {
    const { phoneNumber, password } = req.body;
    const { user, accessToken, refreshToken } = await userLoginService({ phoneNumber, password });

    await redis.set(`refreshToken:${user._id}`, refreshToken, 'EX', 7 * 24 * 60 * 60);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ message: "User logged in successfully", accessToken });
  } catch (error) {
    next(error);
  }
};

module.exports.refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.headers?.authorization?.split(' ')[1];
    if (!refreshToken) return res.status(401).json({ message: "Unauthorized - No token" });

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const storedToken = await redis.get(`refreshToken:${user._id}`);
    if (storedToken !== refreshToken) return res.status(403).json({ message: "Invalid or reused refresh token" });

    const newAccessToken = user.generateAccessToken();
    const newRefreshToken = user.generateRefreshToken();

    await redis.set(`refreshToken:${user._id}`, newRefreshToken, 'EX', 7 * 24 * 60 * 60);

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    next(error);
  }
};

module.exports.userProfile = async (req, res, next) => {
  try {
    const user = req.user;
    res.status(200).json({ message: "User profile fetched successfully", user });
  } catch (error) {
    next(error);
  }
};

module.exports.userLogout = async (req, res, next) => {
  try {
    const user = req.user;
    await redis.del(`refreshToken:${user._id}`);
    res.clearCookie('refreshToken');

    const accessToken = req.headers.authorization?.split(' ')[1];
    if (accessToken) await BlacklistToken.create({ token: accessToken });

    res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    next(error);
  }
};