const handleBetSocket = require('./bet.socket');

module.exports = async (socket) => {

  console.log('[Private] Authenticated socket for user:', socket.userId);

  // Register handlers
  handleBetSocket(socket);

  //

  // Add more private event listeners here
  // socket.on('userNotification', handler);
};
