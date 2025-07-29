const { redis } = require('../config/redis');

const FORMING_KEY = 'formingCandle';
const LAST_CLOSE = 'lastClosePriceOfCandle';

// Update or create the forming candle in Redis
async function updateFormingCandle(price) {
  const now = new Date();
  const minute = new Date(now.setSeconds(0, 0)).toISOString(); // Normalize time to the minute

  let candle = await redis.get(FORMING_KEY);
  if (candle) {
    candle = JSON.parse(candle);
    candle.high = Math.max(candle.high, price);
    candle.low = Math.min(candle.low, price);
    candle.close = price;
  } else {
    const lastClose = await redis.get(LAST_CLOSE);
    candle = {
      time: minute,
      open: lastClose ? parseFloat(lastClose) : price,
      high: price,
      low: price,
      close: price,
    };
    // console.log('[forming] forming candle time:', candle.time);
  }

  await redis.set(FORMING_KEY, JSON.stringify(candle));
  // console.log(`[forming] updateFormingCandle called with price: ${price}`);
}

// Finalize the forming candle and reset
async function popAndResetForming() {
  const data = await redis.get(FORMING_KEY);
  if (!data) return null;

  const candle = JSON.parse(data);
  //The lastPrice of an candle
  await redis.set(LAST_CLOSE, candle.close);
  await redis.del(FORMING_KEY);

  return candle;
}

module.exports = {
  updateFormingCandle,
  popAndResetForming,
};
