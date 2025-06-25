require('dotenv').config({ path: __dirname + '/../.env' });

const { Worker } = require('bullmq');
const { generateCandle } = require('../utils/generateCandles.utils');
const Candle = require('../models/candle.model');

const { connectDb } = require('../config/db');
const { connection } = require('../config/bullmq');
const { redis } = require('../config/redis');

const candleWorker = (io) => {
  // 1. Connect to MongoDB before starting the BullMQ worker
  connectDb()
    .then(() => {
      console.log(' MongoDB connected successfully for candle worker');
    })
    .catch((error) => {
      console.error(` Error connecting to MongoDB: ${error.message}`);
      process.exit(1);
    });

  // 2. Create a BullMQ Worker to process candle generation jobs
  const worker = new Worker(
    'candleQueue',
    async (job) => {
      try {
        if (job.name !== 'generateCandle') return;

        // Get previous candle's close price
        const lastCandle = await Candle.findOne().sort({ createdAt: -1 });
        const prevClose = lastCandle ? lastCandle.close : 25;

        // Generate new candle data
        const newCandle = generateCandle(prevClose);
        const candleTime = new Date();

        const candleData = {
          ...newCandle,
          time: candleTime,
        };

        // Store new candle in MongoDB
        await Candle.create(candleData);

        // Emit candle to all connected clients via socket
        io.emit('newCandle', candleData);
        console.log(' Emitted new candle:', candleData);

        // Save to Redis (latest candle, expires in 5 minutes)
        await redis.set('latestCandle', JSON.stringify(candleData), 'EX', 60 * 5);

        // Save daily candle list in Redis (expires in 2 days)
        const redisKey = `candles:${candleTime.toISOString().slice(0, 10)}`;
        await redis.rpush(redisKey, JSON.stringify(candleData));
        await redis.expire(redisKey, 2 * 24 * 60 * 60);
      } catch (error) {
        console.error(` Error generating candle: ${error.message}`);
      }
    },
    { connection }
  );

  // Optional: Redispatch latest candle on new user connection
  io.on('connection', async (socket) => {
    console.log(" New user connected:", socket.id);
    try {
      const latestCandle = await redis.get('latestCandle');
      console.log("The latest candle is",latestCandle);
      if (latestCandle) {
        socket.emit('latestCandle', JSON.parse(latestCandle));
      }
    } catch (error) {
      console.error(` Error sending latest candle: ${error?.message}`);
    }
  });

  // Global error handling for worker
  worker.on('error', (err) => {
    console.error(' Worker error:', err);
  });

  return worker;
};

module.exports = { candleWorker };
