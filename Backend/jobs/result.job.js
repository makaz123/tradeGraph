
const { resultQueue } = require("../queues/result.queue");


  const addResultJob = async (roundId, delayMs) => {
  try {
    await resultQueue.add(
      "completeRound",
      { roundId },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 2000, 
        },
        delay: delayMs, 
        removeOnComplete: true,
        removeOnFail: {
          count: 5, 
        },
      }
    );

    console.log(
      `[result.job] Scheduled result job for roundId=${roundId} with delay=${delayMs}ms`
    );
  } catch (error) {
    console.error(
      `[result.job] Failed to schedule result job for roundId=${roundId}: ${error.message}`
    );
  }
};



module.exports={addResultJob};