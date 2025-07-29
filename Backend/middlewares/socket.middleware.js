const jwt = require('jsonwebtoken');


module.exports = (socket, next) => {
  const token = socket.handshake.auth?.token



  if (!token) {
    console.log(' No accessToken found in cookies');
    return next(new Error('Access token missing'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(' Token verified. Payload:', decoded);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    console.log(' JWT verification failed:', err.message);
    return next(new Error('Invalid token'));
    
  }
};
