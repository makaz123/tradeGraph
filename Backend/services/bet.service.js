const Round = require("../models/round.model");
const UserBet = require("../models/userBet.model");
const { redis } = require("../config/redis");
const { generateRedisKey } = require("../utils/generateRedisKey");

const createBet = async ({ userId, roundId, betType, betAmount }) => {

  // 1. Get the current round
  const round = await Round.findOne({ roundId, status: "ongoing" });
  if (!round) throw new Error("Invalid or expired round");

  // 2. Check for duplicate bet
  const existing = await UserBet.findOne({ userId, roundId: round._id });
  if (existing) throw new Error("You already placed a bet in this round");

  //It is fine for userId and betId to be ObjectIds
  //Always use the string version of roundId for frontend,Redis and business logic
  const roundIdString = roundId.toString();

  // const candleKey = generateRedisKey('candle', roundId);
  // const candle = await redis.get(candleKey);
  // const parsedCandle = candle ? JSON.parse(candle) : null;

  // if (!parsedCandle || !parsedCandle.open) {
  //   throw new Error('Could not lock price');
  // }

  // const lockedPrice = parsedCandle.open;

  // Can i use last Price from the redis it is acting as current Price
  const lastPrice = await redis.get("lastPrice");

  // 4. Save to MongoDB
  const saved = await UserBet.create({
    userId,
    roundId: roundIdString,
    betAmount,
    betType,
    betStatus: "PENDING",
    profit: 0,
    entryPrice: lastPrice,
  });

  // 5. Also store to Redis for quick analytics
  const redisBetKey = `userBets:${roundIdString}`;
  await redis.rpush(
    redisBetKey,
    JSON.stringify({
      userId,
      roundId: roundIdString,
      betAmount,
      betType,
      entryPrice: lastPrice,
      betId: saved._id,
      timestamp: Date.now(),
    })
  );
  await redis.expire(redisBetKey, 120);

  return {
    userId,
    roundId: roundIdString,
    betAmount,
    betType,
    entryPrice: lastPrice,
    betId: saved._id,
    message: "Bet placed successfully",
  };
};

module.exports = { createBet };
