const {
  addSocketForUser,
  removeSocketForUser,
  getUserSocketIds,
} = require('../utils/socketMap.utils');

module.exports = (privateNamespace) => {
  privateNamespace.on('connection', async (socket) => {
    const userId = socket.userId;
    const socketId = socket.id;
    if (!userId) return socket.disconnect(true);

    await addSocketForUser(userId, socketId);
    console.log('Private client connected:', userId, socketId);

    // Register user-specific event handlers (bets, notifications, etc.)
    


    socket.on('disconnect', async () => {
      await removeSocketForUser(userId, socketId);
    });
  });
}; 