const User = require("../models/user.model");
const AppError = require("../utils/error.utils");

//   if (!phoneNumber || !password || !referredBy) {
//     throw new AppError("All fields are required in user registration", 400);
//   }

//   const existingUser = await User.findOne({ phoneNumber });
//   if (existingUser) {
//     throw new AppError("User already exists", 409);
//   }

//   const referringUser = await User.findOne({ referralCode: referredBy });
//   if (!referringUser) {
//     throw new AppError("The referral code is not valid or user not found", 404);
//   }

//   const newUser = new User({ phoneNumber, password, referredBy });
//   newUser.referralCode = newUser.generateReferralCode();
//   await newUser.save();
//   return newUser;
// };

module.exports.userRegisterService = async ({
  phoneNumber,
  password,
  referredBy,
}) => {
  if (!phoneNumber || !password) {
    throw new AppError("Phone number and password are required", 400);
  }

  const existingUser = await User.findOne({ phoneNumber });
  if (existingUser) {
    throw new AppError("User already exists", 409);
  }

  let referringUser = null;
  if (referredBy) {
    referringUser = await User.findOne({ referralCode: referredBy });
    if (!referringUser) {
      throw new AppError("The referral code is not valid", 404);
    }
  }

  const newUser = new User({ phoneNumber, password });
  if (referredBy) {
    newUser.referredBy = referredBy;
  }
  newUser.referralCode = newUser.generateReferralCode();

  await newUser.save();
  return newUser;
};

module.exports.userLoginService = async ({ phoneNumber, password }) => {
  if (!phoneNumber || !password) {
    throw new AppError("All fields are required in user login", 400);
  }

  const user = await User.findOne({ phoneNumber });
  if (!user) {
    throw new AppError("User not found", 404);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError("Invalid password", 401);
  }

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  return { user, accessToken, refreshToken };
};
