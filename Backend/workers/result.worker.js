const { Worker } = require("bullmq");
const { completeRound } = require("../services/round.service");
const Round = require("../models/round.model");
const Candle = require("../models/candle.model");
const userBetModel = require("../models/userBet.model");
const { redis, connection } = require("../config/redis");
const { getUserSocketIds } = require("../utils/socketMap.utils");
const { determineAdminTarget } = require("../utils/adminProfit.utils");

const resultWorker = async (io) => {
  const worker = new Worker(
    "resultQueue",
    async (job) => {
      const { roundId } = job.data;
      if (!roundId) {
        console.error("[result.worker] ❌ Missing roundId in job data.");
        return;
      }

      try {
        console.log(`\n[result.worker] ▶️ Processing result for roundId: ${roundId}`);

        // Fetch round from Redis
        const roundInfoStr = await redis.get(`round:${roundId}`);
        if (!roundInfoStr) throw new Error(`Redis: round:${roundId} not found`);

        const roundInfo = JSON.parse(roundInfoStr);
        const startingPrice = roundInfo.startingPrice;
        if (typeof startingPrice !== "number") {
          throw new Error(`Invalid startingPrice for round ${roundId}`);
        }

        // Fetch round from MongoDB
        const round = await Round.findOne({ roundId }).sort({ createdAt: -1 });
        if (!round) throw new Error(`MongoDB: round ${roundId} not found`);

        if (round.status === "completed") {
          console.log(`[result.worker] ⏭️ Round ${roundId} already completed.`);
          return;
        }

        // Get totals BEFORE resetting them
        const { targetPrice, result: desiredResult, totalUp, totalDown } = await determineAdminTarget(startingPrice);

        // Get current ending price from Redis
        let endingPrice = parseFloat(await redis.get("lastPrice"));
        if (isNaN(endingPrice)) throw new Error("Invalid or missing lastPrice in Redis");

        let actualResult = endingPrice > startingPrice ? "up" : "down";

        // Force result if needed (Admin Profit Control)
        if (desiredResult !== actualResult) {
          console.log(`[Admin Profit] 🔧 Overriding result. Desired: ${desiredResult}, Actual: ${actualResult}`);
          endingPrice = desiredResult === "up" ? startingPrice + 0.1 : startingPrice - 0.1;
          actualResult = desiredResult;
        }

        const result = actualResult;

        console.log(`[result.worker] ✅ Round ${roundId} result: ${result}`);
        console.log(`  ├─ Starting Price: ${startingPrice}`);
        console.log(`  ├─ Ending Price:   ${endingPrice}`);
        console.log(`  └─ Total UP: ${totalUp}, Total DOWN: ${totalDown}`);

        // Update round in DB
        const completedRound = await completeRound(roundId, startingPrice, endingPrice, result);
        if (!completedRound) throw new Error(`Failed to update round ${roundId}`);

        await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay

        // Emit public result
        io.of("/public").emit("roundCompleted", {
          roundId: completedRound.roundId,
          startingPrice,
          endingPrice,
          result,
          status: completedRound.status,
        });

        // Handle user bets
        const userBets = await userBetModel.find({ roundId });
        if (!userBets.length) {
          console.log(`[result.worker] 📭 No user bets for round ${roundId}`);
          return;
        }

        for (const bet of userBets) {
          let profit = -bet.betAmount;
          let betResult = "loss";
          const betType = bet.betType?.toLowerCase();

          if ((betType === "up" && result === "up") || (betType === "down" && result === "down")) {
            profit = bet.betAmount * 1.93;
            betResult = "win";
          }

          bet.profit = profit;
          bet.result = betResult;
          bet.betStatus = "COMPLETED";
          await bet.save();

          const socketIds = await getUserSocketIds(bet.userId);
          socketIds.forEach((socketId) => {
            io.of("/private").to(socketId).emit("betResult", {
              roundId,
              betId: bet._id,
              result: betResult,
              profit,
              entryPrice: bet.entryPrice,
              startingPrice,
              endingPrice,
              betType: bet.betType,
              sentAt: Date.now(),
            });
          });

          console.log(`[result.worker] 🎯 Sent bet result to user ${bet.userId}: ${betResult}`);
        }

        // 🔄 Reset totals at the end
        await redis.set("TotalUpAmount", 0);
        await redis.set("TotalDownAmount", 0);
        console.log("[result.worker] ♻️ Reset TotalUpAmount and TotalDownAmount after round", roundId);

      } catch (error) {
        console.error(`[result.worker] ❌ Error in round ${roundId}:`, error.message);
      }
    },
    { connection, concurrency: 1 }
  );

  worker.on("completed", (job) => {
    console.log(`[result.worker] ✅ Job completed: ${job.id}`);
  });

  worker.on("failed", (job, err) => {
    console.error(`[result.worker] ❌ Job failed: ${job.id}, Error: ${err.message}`);
  });
};

module.exports = { resultWorker };
