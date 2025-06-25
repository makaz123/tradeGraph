const registerPublicSocket = require('./public.socket');
const registerPrivateSocket = require('./private.socket');
const socketAuth = require('../middlewares/socket.middleware');

const {
  addSocketForUser,
  removeSocketForUser,
  getUserSocketIds,
} = require('../utils/socketMap.utils'); 

module.exports = (io) => {
  
  // Public namespace (no auth)
  const publicNamespace = io.of('/public');
  registerPublicSocket(publicNamespace);

  // Private namespace (auth required)
  const privateNamespace = io.of('/private');
  privateNamespace.use(socketAuth);
  registerPrivateSocket(privateNamespace);

  //When a new socket connection is made
  io.on('connection', async (socket) => {
    try {
      const socketId = socket.id;
      const userId = socket.userId;
      console.log(`userId on socket:`,userId);

      if (!userId) {
        console.log(` Connection rejected: userId missing on socket`);
        return socket.disconnect(true);
      }
      console.log(`User connected:${userId} with socket ${socketId}`);

      //  Store mapping in Redis (userId → socketIds)
      await addSocketForUser(userId, socketId);

     
      //  Register all event listeners for this user (like placeBet, cancelBet, etc.)
      handleBetSocket(socket, io);

      //  Cleanup on disconnect
      socket.on('disconnect', async () => {
        console.log(` User disconnected: ${userId} from socket ${socketId}`);
        await removeSocketForUser(userId, socketId);
      });

    } catch (err) {
      console.error(' Socket connection error:', err.message);
      socket.disconnect(true);
    }
  });
};
