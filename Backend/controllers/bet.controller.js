const userBetModel = require("../models/userBet.model");
const roundModel = require("../models/round.model");
const { addjobToBetQueue } = require("../jobs/bet.job");
const { redis } = require("../config/redis");

module.exports.placeBet = async (req, res, next) => {
  try {
    const { amount, direction, roundId } = req.body;
    const userId = req.user._id;
    if (!amount || isNaN(amount) || amount < 70) {
      return res.status(400).json({ message: "Amount must be a number >= 70" });
    }
    //check if round is ongoing
    const round = await roundModel.findOne({ roundId, status: "ongoing" });
    if (!round) {
      return res
        .status(400)
        .json({ message: "Round is not ongoing or does not exist" });
    }
    //Close betting before 10 seconds of round end
    const now = Date.now(); //in ms
    const roundEnd = new Date(round.endTime).getTime();
    // if (roundEnd - now <= 5000) {
    //   return res.status(400).json({
    //     message: "Betting is closed for this round",
    //   });
    // }

    //Add job to BullMq
    await addjobToBetQueue({
      userId,
      roundId,
      betAmount: amount,
      betType: direction,
   
    });
    return res.status(202).json({ message: "Bet is being processed..." });
  } catch (error) {
    next(error);
  }
};

//We only need the roundId of the current round
module.exports.getLiveRoundInfo = async (req, res, next) => {
  try {
    const currentRoundStr = await redis.get("currentRound");
    if (!currentRoundStr) {
      return res.status(404).json({ message: "Current round not found" });
    }
    const currentRound = JSON.parse(currentRoundStr);
    const { roundId } = currentRound;
    return res.status(200).json({ roundId });
  } catch (error) {
    next(error);
  }
};

module.exports.getAllTrades = async (req, res, next) => {
  try {
  

  const allTrades = await userBetModel.find({ userId: req.user._id }); 

    if (allTrades) {
      return res.status(200).json(allTrades);
    }
  } catch (error) {
    next(error);
  }
};
