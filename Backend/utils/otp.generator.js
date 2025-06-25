const crypto = require('crypto');



// module.exports=generateSecureOtp
 exports.generateSecureOtp=async(length=6)=>{
  try{
    const digits='0123456789';
    let otp='';
    for(let i=0;i<length;i++){
      const byte=crypto.randomBytes(1)[0];
      otp+=digits[byte % digits.length];
    }
    return otp;

  }
  catch(error){
    throw new AppError("Error generating OTP",500)
  }
 }
