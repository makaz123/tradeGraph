const { candleQueue } = require("../queues/candle.queue");

const candleJob = async () => {
  try {
    await candleQueue.add(
      "finalizeCandle",
      {}, // no data payload
      {
        jobId: "finalize-candle-v2", // unique ID
        repeat: {
          every: 60 * 1000, // every minute
          // offset: 3000, // wait 3 s into the new minute
        },
        attempts: 3,
        backoff: { type: "exponential", delay: 5000 },
        removeOnComplete: true,
      }
    );

  } catch (error) {
    console.error("Failed to schedule candle job:", error.message);
  }
};

module.exports = { candleJob };
