const Redis = require("ioredis");

//Redis connection configuration for using redis commands directly
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,

  db: process.env.REDIS_DB,
  maxRetriesPerRequest: null, //Important for Bull mq
});
redis.on("connect", () => {
  console.log("Redis Connected");
});

redis.on("error", (err) => {
  console.error(`Redis Error: ${err?.message}`);
  throw err;
});

//Plain connection for bullmq and workers
const connection = {
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,

  db: process.env.REDIS_DB,
  maxRetriesPerRequest: null, // Important for BullMQ
};

module.exports = { redis, connection };
