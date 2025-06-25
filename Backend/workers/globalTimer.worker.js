require("dotenv").config();
const { Worker } = require("bullmq");
const { globalTimerQueue } = require("../queues/globalTimer.queue");
const { redis, connection } = require("../config/redis");

const CURRENT_ROUND_KEY = "currentRound";

// Accept both io and publicNamespace for flexibility
const globalTimerWorker = (io, publicNamespace) => {
  const pubNS = publicNamespace || io.of && io.of('/public') || io;

  // Start a BullMQ worker for processing "tick" jobs
  new Worker(
    "globalTimerQueue",
    async (job) => {
      if (job.name === "tick") {
        const roundId = `round-${Date.now()}`;
        const startTime = Date.now();

        const currentRound = {
          id: roundId,
          startTime, 
          duration: 60,
          endTime: startTime + 60 * 1000,
        };

        try {
          await redis.set(
            CURRENT_ROUND_KEY,
            JSON.stringify(currentRound),
            "EX",
            300 
          );
          console.log("Redis SET currentRound:", currentRound);
        } catch (error) {
          console.error(" Redis SET Error:", error.message);
        }

        const serverTime = Date.now(); // The time on the server when the message is sent

        // Emit the new round to all public clients
        pubNS.emit("newRound", {
          ...currentRound,
          serverTime,
        });

        console.log(" Emitted newRound (public):", { ...currentRound, serverTime });
      }
    },
    { connection }
  );

  //  On new public client connection, send them the current round
  pubNS.on("connection", async (socket) => {
    console.log(" Public user connected:", socket.id);

    try {
      const currentRoundData = await redis.get(CURRENT_ROUND_KEY);
      console.log(" Redis GET currentRound:", currentRoundData);

      if (currentRoundData) {
        const currentRound = JSON.parse(currentRoundData);
        const serverTime = Date.now();

        socket.emit("currentRound", {
          ...currentRound,
          serverTime,
        });

        console.log(" Sent currentRound to (public):", socket.id, currentRound);
      } else {
        console.warn(" No current round found in Redis for new public user.");
      }
    } catch (err) {
      console.error(" Redis GET Error:", err.message);
    }
  });
};

module.exports = { globalTimerWorker };
