const {redis}=require('../config/redis')


//Add socket Id for a new User
module.exports.addSocketForUser = async (userId, socketId) => {
  await redis.sadd(`userSockets:${userId}`, socketId);
};

//Remove SocketId for a User when disconnected
module.exports. removeSocketForUser = async (userId, socketId) => {

  await redis.srem(`userSockets:${userId}`, socketId);
};

//Get all socket Ids for a user
module.exports.getUserSocketIds = async (userId) => {
  
  return await redis.smembers(`userSockets:${userId}`);
};
