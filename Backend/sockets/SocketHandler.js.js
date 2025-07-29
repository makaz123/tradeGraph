const registerPublicHandlers  = require('./public.socket');
const registerPrivateHandlers = require('./private.socket');
const socketAuth = require('../middlewares/socket.middleware');
const {
  addSocketForUser,
  removeSocketForUser
} = require('../utils/socketMap.utils');

module.exports = (io) => {

 //PUBLIC NAMESPACE
  const publicNamespace = io.of('/public');

  publicNamespace.on('connection', async (socket) => {
    console.log('[Public] Client connected:', socket.id);

     //When the socket connects it tries to get the userId from the auth Payload
    const userId = socket.handshake.auth?.userId;

    console.log('The public userId is',userId)
   //Track this userId in public if present
    if (userId) {
      await addSocketForUser(userId, socket.id);
    } else {
      console.warn('[PUBLIC SOCKET] No userId provided');
    }
    
    //Register Universal Handlers
    registerPublicHandlers(socket);

    socket.on('error', (err) =>
      console.error('[Public Socket Error]', err.message || err)
    );

    socket.on('disconnect', async (reason) => {
      console.log(`[Public] Client disconnected: ${socket.id} | Reason: ${reason}`);
      if (userId) {
        await removeSocketForUser(userId, socket.id);
      }
    });
  });

   

  const privateNamespace = io.of('/private');

  // Attach auth middleware (adds socket.userId)
  privateNamespace.use(socketAuth);

  privateNamespace.on('connection', async (socket) => {
    const { id: socketId, userId } = socket;

    if (!userId) {
      console.warn('[Private] Connection rejected: Missing userId');
      return socket.disconnect(true);
    }

    console.log('[Private] Client connected:', userId, socketId);

    try {
      await addSocketForUser(userId, socketId);

      socket.setMaxListeners(20);         // optional

      await registerPrivateHandlers(socket);

      socket.on('error', (err) =>
        console.error(`[Private] Socket error (userId=${userId}):`, err.message || err)
      );

      socket.on('disconnect', async (reason) => {
        console.log(`[Private] Client disconnected: userId=${userId}, socketId=${socketId}, reason=${reason}`);
        await removeSocketForUser(userId, socketId);
      });

    } catch (err) {
      console.error(`[Private] Connection error for userId=${userId}:`, err.message);
      socket.disconnect(true);
    }
  });
};
