// controllers/otp.controller.js
const { sendOtpService, verifyOtpService } = require('../services/otp.service');
const AppError = require('../utils/error.utils');

module.exports.sendOtpController = async (req, res, next) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) throw new AppError("Phone Number is required", 400);

    await sendOtpService({ phoneNumber });
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports.verifyOtpController = async (req, res, next) => {
  try {
    const { phoneNumber, otp } = req.body;
    if (!phoneNumber || !otp) {
      throw new AppError("Phone Number and OTP are required", 400);
    }

    await verifyOtpService({ phoneNumber, otp });
    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    next(error);
  }
};
