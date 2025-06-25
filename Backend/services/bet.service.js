


const Round = require('../models/round.model');
const UserBet = require('../models/userBet.model');
const {redis}=require('../config/redis');
const {generateRedisKey}=require('../utils/generateRedisKey')

const createBet = async ({ userId, roundId, betType, betAmount }) => {
  

  // 1. Get the current round
  const round = await Round.findOne({ roundId, status: 'ongoing' });
  if (!round) throw new Error('Invalid or expired round');

  // 2. Check for duplicate bet
  const existing = await UserBet.findOne({ userId, roundId: round._id });
  if (existing) throw new Error('You already placed a bet in this round');

  // 3. Lock price from Redis candle
  const candleKey = generateRedisKey('candle', roundId); // e.g. candle:round-123
  const candle = await redis.get(candleKey);
  const parsedCandle = candle ? JSON.parse(candle) : null;

  if (!parsedCandle || !parsedCandle.open) {
    throw new Error('Could not lock price');
  }

  const lockedPrice = parsedCandle.open;

  // 4. Save to MongoDB
  const saved = await UserBet.create({
    userId,
    roundId: round._id,
    betAmount,
    betType,
    betStatus: 'PENDING',
    profit: 0,
    loss: 0,
    lockedPrice,
  });

  // 5. Also store to Redis for quick analytics
  const redisBetKey = generateRedisKey('bets', roundId); // bets:round-123
  await redis.rpush(redisBetKey, JSON.stringify({
    userId,
    betAmount,
    betType,
    lockedPrice,
    timestamp: Date.now()
  }));
  await redis.expire(redisBetKey, 120); // expire in 2 minutes

  return {
    roundId,
    betAmount,
    betType,
    lockedPrice,
    message: 'Bet placed successfully'
  };
};

module.exports = { createBet };
