const crypto = require('crypto');

function generateSecureOtp(length = 6) {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i++) {
    const byte = crypto.randomBytes(1)[0];
    otp += digits[byte % digits.length];
  }
  return otp;
}


module.exports=generateSecureOtp
