// services/otp.service.js
const crypto = require("crypto");
// const redis = require("../config/redis");
const {redis}=require('../config/redis')
const AppError = require("../utils/error.utils");
const { generateSecureOtp } = require("../utils/otp.generator");
const User = require("../models/user.model");

module.exports.sendOtpService = async ({ phoneNumber }) => {
  const existingUser = await User.findOne({ phoneNumber });
  if (existingUser) throw new AppError("User already exists", 400);

  // Check cooldown
  const cooldownKey = `cooldown:${phoneNumber}`;
  const isInCooldown = await redis.exists(cooldownKey);
  if (isInCooldown) {
    throw new AppError("Please wait before requesting another OTP", 429);
  }

  // Generate and hash OTP
  const otp = await generateSecureOtp();
  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

  // Save OTP + Cooldown in Redis
  await redis.multi()
    .set(`otp:${phoneNumber}`, hashedOtp, 'EX', 60)
    .set(cooldownKey, '1', 'EX', 30)
    .exec();

  // Send or log OTP (Mock for now)
  console.log(`OTP for ${phoneNumber}: ${otp}`);
  console.log("Redis OTP (hashed):", await redis.get(`otp:${phoneNumber}`));

  return true;
};

module.exports.verifyOtpService = async ({ phoneNumber, otp }) => {
  const retryKey = `retryCount:${phoneNumber}`;
  const storedOtpKey = `otp:${phoneNumber}`;

  const retryCount = parseInt(await redis.get(retryKey)) || 0;
  if (retryCount >= 5) {
    throw new AppError("Too many incorrect attempts. Try again later.", 429);
  }

  const ttl = await redis.ttl(storedOtpKey);
  if (ttl <= 0) {
    throw new AppError("OTP expired", 400);
  }

  const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");
  const storedOtp = await redis.get(storedOtpKey);

  if (!storedOtp || storedOtp !== hashedOtp) {
    await redis.multi()
      .incr(retryKey)
      .expire(retryKey, 120)
      .exec();
    throw new AppError("Invalid OTP", 400);
  }

  // OTP is valid
  await redis.multi()
    .del(storedOtpKey)
    .del(retryKey)
    .set(`otpVerified:${phoneNumber}`, "true", "EX", 300)
    .exec();

  return true;
};
