require("dotenv").config();
const { Worker } = require("bullmq");
const { connection, redis } = require("../config/redis");
const { updateFormingCandle } = require("../services/candleForming.service");
const { determineAdminTarget } = require("../utils/adminProfit.utils"); // Import helper

const globalTimerWorker = (io) => {
  new Worker(
    "globalTimerQueue",
    async (job) => {
      if (job.name !== "tick") return;

      // Get Previous Price
      const last = parseFloat((await redis.get("lastPrice")) || "22000");
      const startingPrice = parseFloat((await redis.get("StartingPrice")) || last);

      const mode = await redis.get("adminControlMode");
      let change = 0;

      // Get admin target and bet totals (we still need this for profit mode)
      const { targetPrice, result, totalUp, totalDown } = await determineAdminTarget(startingPrice);

      if (mode === "profit" && (totalUp > 0 || totalDown > 0)) { // Check for bets
        let scaleFactor = parseFloat((await redis.get("adminProfitScaleFactor")) || "0.25");
        let maxChange = parseFloat((await redis.get("adminProfitMaxChange")) || "15");

        const roundEndTime = parseInt(await redis.get("currentRoundEndTime")) || "0";
        const now = Date.now();

        const hasBets = totalUp > 0 || totalDown > 0;
        const timeToEnd = roundEndTime - now;

        let prevChange = parseFloat((await redis.get("prevPriceChange")) || "0");

        // In last 5s, aggressively move price toward target
        if (hasBets && timeToEnd <= 5000) {
          console.log("[Admin Profit Mode] Last 5 seconds: using aggressive price control!");

          // Calculate required change to reach target
          const requiredChange = targetPrice - last;
          const timeLeft = Math.max(timeToEnd, 1000); // Avoid division by zero

          // More aggressive in final seconds
          scaleFactor = 0.9;
          maxChange = Math.abs(requiredChange) * (1000 / timeLeft);

          // Force price movement toward target
          change = Math.sign(requiredChange) * Math.min(Math.abs(requiredChange), maxChange);
        } else {
          // Normal trading - slight bias toward admin profit
          const randomness = (Math.random() - 0.5) * 2; // -1 to 1
          const direction = (result === "up") ? 1 : -1; // Bias towards result
          change = direction * (Math.abs(randomness) * maxChange * scaleFactor);
        }

        // Smooth transitions
        change = prevChange * 0.7 + change * 0.3;
        await redis.set("prevPriceChange", change);
      } else {
        // Random mode - NO admin bias
        const randomness = (Math.random() - 0.5) * 10; //  between -5 and 5
        change = randomness;
      }

      // Limit Price Movement
      const maxTickChange = 2; // Example: Limit to 2 units per tick
      change = Math.max(Math.min(change, maxTickChange), -maxTickChange);

      // Final price calculation with bounds
      const newPrice = parseFloat((last + change).toFixed(2));

      // Update Redis and emit
      await redis.set("lastPrice", newPrice);
      await updateFormingCandle(newPrice);

      io.of("/public").emit("priceTick", { price: newPrice });
    },
    {
      connection,
      concurrency: 1,
    }
  ).on("failed", (job, err) => {
    console.error("[globalTimerWorker] ❌ Job failed:", err);
  });
};

module.exports = { globalTimerWorker };