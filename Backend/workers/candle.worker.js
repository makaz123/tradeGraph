require("dotenv").config({ path: __dirname + "/../.env" });

const { Worker } = require("bullmq");
const Candle = require("../models/candle.model");
const { connectDb } = require("../config/db");
const { connection, redis } = require("../config/redis");
const { popAndResetForming } = require("../services/candleForming.service");

const candleWorker = (io) => {
  connectDb()
    .then(() => console.log(" MongoDB connected for candle worker"))
    .catch((err) => {
      console.error(" MongoDB connection failed:", err.message);
      process.exit(1);
    });

  const worker = new Worker(
    "candleQueue",
    async (job) => {
      if (job.name !== "finalizeCandle") return;

      try {
        const candleData = await popAndResetForming();

        if (!candleData || !candleData.open || !candleData.close) {
          console.warn(" Invalid or missing candle data:", candleData);
          return;
        }

        // Normalize time to start of minute
        const now = new Date();
        now.setSeconds(0, 0);
        candleData.time = now;

        // Save finalized candle to MongoDB
        await Candle.create(candleData);
        console.log("[candle.worker]  Candle saved to DB:", candleData);

        // Emit candle to clients
        io.of("/public").emit("newCandle", {
          ...candleData,
          sentAt: Date.now(),
        });

        const timestampKey = `candle:${now.toISOString()}`;
        await redis.set(timestampKey, JSON.stringify(candleData), "EX", 3600);

        await redis.set("latestCandle", JSON.stringify(candleData), "EX", 300);

        const dayKey = `candle:daily:${now.toISOString().slice(0, 10)}`;
        await redis.rpush(dayKey, JSON.stringify(candleData));
        await redis.expire(dayKey, 2 * 24 * 60 * 60);
      } catch (err) {
        console.error(" [candle.worker] Error:", err);
      }
    },
    { connection, concurrency: 1 }
  );

  worker.on("error", (err) => {
    console.error(" [candle.worker] Worker crashed:", err);
  });

  return worker;
};

module.exports = { candleWorker };
