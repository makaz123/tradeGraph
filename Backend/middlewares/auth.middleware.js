const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

module.exports.authUser = async (req, res, next) => {
  try {
    const accessToken = req.cookies?.accessToken || req.headers.authorization?.split(' ')[1];

    if (!accessToken) return res.status(401).json({ message: 'Unauthorized' });

    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(401).json({ message: 'User not found' });

    req.user = user;
    
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Access Token Expired or Invalid' });
  }
};
