const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {handleValidationErrors}=require('../middlewares/validation');
const {sendOtpController,verifyOtpController}=require('../controllers/otp.controller')
const {sensitiveApiLimiter}=require('../middlewares/rateLimiter')




// Send OTP
router.post('/send-otp', sensitiveApiLimiter,[
  check('phoneNumber').isMobilePhone().withMessage('Invalid mobile number')
 
], handleValidationErrors, sendOtpController);

// Verify OTP  
router.post('/verify-otp',sensitiveApiLimiter, [
  check('phoneNumber').isMobilePhone().withMessage('Invalid mobile number'),
  check('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
], handleValidationErrors, verifyOtpController);

module.exports = router;