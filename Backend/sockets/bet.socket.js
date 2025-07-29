const { addBetJob } = require("../jobs/bet.job");

module.exports = (socket) => {
  socket.on("placeBet", async (data) => {
    try {
      const { roundId, betType, betAmount } = data;

      if (!roundId || !betType || !betAmount) {
        return socket.emit("betError", {
          message: "Missing required fields",
        });
      }

      // Add job to queue
      await addBetJob({
        userId,
        roundId,
        betType,
        betAmount,
      });

      //  Acknowledge that bet is being processed
      socket.emit("betProcessing", {
        message: "Your bet is being processed...",
        roundId,
      });
    } catch (err) {
      console.error("[Socket:placeBet] Job creation failed:", err.message);
      socket.emit("betError", {
        message: "Failed to place bet. Try again.",
      });
    }
  });
};
