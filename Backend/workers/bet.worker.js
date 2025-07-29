const { Worker } = require("bullmq");
const { connection } = require("../config/redis");
const userModel = require("../models/user.model");
const userBetModel = require("../models/userBet.model");
const {getUserSocketIds}=require("../utils/socketMap.utils")
  const { redis } = require("../config/redis");

const betWorker = async (io) => {
  const worker = new Worker(
    "betQueue",
    async (job) => {
      if (job.name === "betJob") {
        const { userId, roundId, betAmount, betType, entryPrice } = job.data;

        try {
          
          //Prevent betting in the last 5 seconds of the round
          const earlyEndTime = parseInt(await redis.get("currentRoundEndTime"));
          if (earlyEndTime && Date.now() >= earlyEndTime) {
            console.log(`Bet rejected: round ${roundId} is closed for betting (last 5 seconds)`);
         
            const socketIds = await getUserSocketIds(userId);
            for (const socketId of socketIds) {
              io.of("/private").to(socketId).emit("betError", {
                message: "Betting is closed for this round (last 5 seconds).",
              });
            }
            return;
          }
          // // Step 1: Fetch user and validate balance
          // const user = await userModel.findById(userId);
          // if (!user) throw new Error('User not found');
          // if (user.balance < betAmount) throw new Error('Insufficient balance');

          // // Step 2: Deduct balance
          // user.balance -= betAmount;
          // await user.save();

          // Step 3: Create bet
          const newBet = await userBetModel.create({
            userId,
            roundId,
            betAmount,
            betType,
            entryPrice,
            betStatus: "COMPLETED",
          });

          console.log(` Bet placed for user ${userId} in round ${roundId}`);

       
        
          if (betType === "UP") {
            const prev = parseFloat((await redis.get("TotalUpAmount")) || "0");
            await redis.set("TotalUpAmount", prev + betAmount);
            console.log(`[bet.worker] Updated TotalUpAmount: ${prev} + ${betAmount} = ${prev + betAmount}`);
          } else if (betType === "DOWN") {
            const prev = parseFloat((await redis.get("TotalDownAmount")) || "0");
            await redis.set("TotalDownAmount", prev + betAmount);
            console.log(`[bet.worker] Updated TotalDownAmount: ${prev} + ${betAmount} = ${prev + betAmount}`);
          }

          

          const publicPayload = {
            betId: newBet._id.toString(),
            userId: newBet.userId.toString(),
            roundId:
              typeof newBet.roundId === "object"
                ? newBet.roundId.toString()
                : newBet.roundId,
            betAmount: newBet.betAmount,

            
            betType: newBet.betType,
            entryPrice: newBet.entryPrice,
            
          };

          // Step 4: Notify user's own sockets (private)
          const socketIds = await getUserSocketIds(userId);
          for (const socketId of socketIds) {
            io.of("/private").to(socketId).emit("betPlaced",publicPayload)

          }
          console.log(" Emitting betPlaced to user sockets:", socketIds);

          const skipSocketIds = await getUserSocketIds(userId);

          // Step 5: Notify all users globally (public) except the socketIds of this user
          io.of("/public")
            .except(skipSocketIds)
            .emit("betPlacedGlobal",publicPayload);
        } catch (error) {
          console.error(
            ` Failed to place bet for user ${userId}:`,
            error.message
          );

          // Notify user of the error on all private sockets
          const socketIds = await getUserSocketIds(userId);
          for (const socketId of socketIds) {
            io.of("/private").to(socketId).emit("betError", {
              message: "Failed to place bet. Please try again.",
              error: error.message,
            });
          }
        }
      }
    },
    { connection }
  );

  console.log(" Bet Worker started");
};

module.exports = { betWorker };
