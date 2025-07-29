const { Worker } = require("bullmq");
const { createRound } = require("../services/round.service");
const { redis, connection } = require("../config/redis");
const { addResultJob } = require("../jobs/result.job");
const Candle = require("../models/candle.model"); 


const CURRENT_ROUND_KEY = "currentRound";

const roundWorker = async (io) => {
  try {
    const worker = new Worker(
      "roundQueue",
      async (job) => {
        if (job.name !== "round") return;

      
        const now = new Date(); 
        now.setSeconds(0, 0);

        // Calculate the previous candle time
        const lastMinute = new Date(now.getTime() - 60_000);
        const candleTime = lastMinute.toISOString();
        console.log(`[round.worker] Looking for candle at: ${candleTime}`);

        // Method 1: Try to get the specific candle by time (most accurate)
        let latestCandle = await Candle.findOne({ time: candleTime });
        
        // Method 2: If specific candle not found, get the most recent one
        if (!latestCandle) {
          console.log(`[round.worker] Specific candle not found, getting latest candle`);
          latestCandle = await Candle.findOne().sort({ time: -1 });
        }

        if (!latestCandle || !latestCandle.close) {
          console.error(`[round.worker] No candle found for ${candleTime}`);
        }

        // Use current price from Redis as startingPrice
        const redisPrice = await redis.get("lastPrice");
        const startingPrice = parseFloat(redisPrice || "22000");
        console.log(`[round.worker] Starting price from Redis lastPrice: ${startingPrice}`);

        // Create new round
        const startTime = new Date();
        const endTime = new Date(startTime.getTime() + 60_000);
        const round = await createRound(startingPrice, startTime, endTime);

        console.log(`[round.worker] Round created: [${round.roundId}] with price ${startingPrice}`);

        // Cache round info
        const roundInfo = {
          roundId: round.roundId,
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          status: round.status,
          startingPrice,
        };
      
        // Only use round-specific key
        const roundSpecificKey = `round:${round.roundId}`;
        await redis.set(roundSpecificKey, JSON.stringify(roundInfo), "EX", 300);
        console.log(`[round.worker] Cached round [${round.roundId}]`);

        //Set Current round in Redis
       await redis.set(CURRENT_ROUND_KEY, JSON.stringify(roundInfo));
        console.log(`[round.worker] Cached current round: ${round.roundId}`);

        // Emit to frontend
        io.of("/public").emit("roundCreated", {
          ...roundInfo,
          // serverTime: Date.now(),
           serverTime: new Date(roundInfo.startTime).getTime(),
        });
        console.log(`[round.worker] roundCreated event emitted`);

        // Schedule result job
        // Schedule result job 5 seconds early
        const earlyCloseMs = 5000;
        const resultJobDelay = endTime.getTime() - Date.now() - earlyCloseMs;
        // Set the early close time in Redis for globalTimer to use
        const earlyEndTime = endTime.getTime() - earlyCloseMs;
        await redis.set("currentRoundEndTime", earlyEndTime);
        await addResultJob(round.roundId, resultJobDelay);
        console.log(`[round.worker] Result job scheduled 5 seconds early in ${resultJobDelay}ms (early end time: ${new Date(earlyEndTime).toISOString()})`);
      },
      { connection }
    );

    worker.on("error", (err) => {
      console.error(`[round.worker] Worker error:`, err);
    });

    console.log(`[round.worker] Round worker started`);
  } catch (err) {
    console.error(`[round.worker] Failed to initialize round worker:`, err.message);
  }
};

module.exports = { roundWorker };