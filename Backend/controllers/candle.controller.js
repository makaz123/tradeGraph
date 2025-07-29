// const Candle=require('../models/candle.model');
// const errorHandler=require('../middlewares/error.middleware');


// exports.getHistoricalCandles=async(req,res,next)=>{
//     try{
//         const days=parseInt(req.query.days || 2);
//         //Calculate a unix timestamp in seconds for the cutoff data
//         const from=Math.floor(Date.now()/1000)-days*24*60*60;
//         //Fetch two days candles from the database
//         const candles=await Candle.find({time:{$gte:from}}).sort({time:1});

//         res.status(200).json({
//             success:true,
//             data:candles
//         })
    

//     }
//     catch(error){
//         next(error);
//     }
// }


// exports.getHistoricalCandles = async (req, res, next) => {
//   try {
//     const days = parseInt(req.query.days || 2);
//     const from = Math.floor(Date.now() / 1000) - days * 24 * 60 * 60;

//     // 1. Fetch historical candles from MongoDB
//     let candles = await Candle.find({ time: { $gte: from } }).sort({ time: 1 });

//     // 2. Get the latest candle from Redis
//     const redisCandleRaw = await redis.get('latestCandle');
//     const redisCandle = redisCandleRaw ? JSON.parse(redisCandleRaw) : null;

//     // 3. Append Redis candle if it's newer
//     if (redisCandle) {
//       const lastDbCandle = candles[candles.length - 1];

//       // Redis time is in ISO string, convert both to timestamps
//       const redisTime = new Date(redisCandle.time).getTime();
//       const lastDbTime = lastDbCandle ? new Date(lastDbCandle.time).getTime() : 0;

//       if (redisTime > lastDbTime) {
//         candles.push(redisCandle);
//       }
//     }

//     res.status(200).json({
//       success: true,
//       data: candles,
//     });

//   } catch (error) {
//     next(error);
//   }
// };
// exports.getHistoricalCandles = async (req, res, next) => {
//   try {
//     const days = parseInt(req.query.days || 2);
//     const from = Math.floor(Date.now() / 1000) - days * 24 * 60 * 60;

//     let candles = await Candle.find({ time: { $gte: from } }).sort({ time: 1 });

//     const redisCandleRaw = await redis.get('latestCandle');
//     const redisCandle = redisCandleRaw ? JSON.parse(redisCandleRaw) : null;

//     if (redisCandle && redisCandle.time) {
//       const redisTime = new Date(redisCandle.time).getTime();
//       const lastDbTime = candles.length
//         ? new Date(candles[candles.length - 1].time).getTime()
//         : 0;

//       const isDuplicate = candles.some(
//         (c) => new Date(c.time).getTime() === redisTime
//       );

//       if (redisTime > lastDbTime && !isDuplicate) {
//         candles.push(redisCandle);
//       }
//     }

//     res.status(200).json({
//       success: true,
//       data: candles,
//     });

//   } catch (error) {
//     next(error);
//   }
// };

const Candle = require('../models/candle.model'); // Adjust path to your Candle model
const { redis } = require('../config/redis'); // Adjust path to your Redis config

exports.getHistoricalCandles = async (req, res, next) => {
  try {
    // Get 'days' from query, default to 2 days
    const days = parseInt(req.query.days) || 2;

    // Calculate timestamp from `days` ago
    const from = Math.floor(Date.now() / 1000) - days * 24 * 60 * 60;

    // 1. Fetch candles from MongoDB (time is stored in seconds)
    const candles = await Candle.find({ time: { $gte: from } }).sort({ time: 1 });

    // 2. Try to get the latest candle from Redis
    const redisCandleRaw = await redis.get('latestCandle');
    let redisCandle = null;

    if (redisCandleRaw) {
      try {
        redisCandle = JSON.parse(redisCandleRaw);
      } catch (parseErr) {
        console.error('[getHistoricalCandles] Failed to parse Redis candle:', parseErr);
      }
    }

    // 3. Append Redis candle if it’s newer than the last DB candle
    if (redisCandle) {
      const lastDbCandle = candles[candles.length - 1];

      const redisTime = new Date(redisCandle.time).getTime(); // ms
      const lastDbTime = lastDbCandle ? new Date(lastDbCandle.time).getTime() : 0;
      console.log('The redis time is',redisTime);
      console.log('The lastDbTime is',lastDbTime);

      if (redisTime > lastDbTime) {
        candles.push(redisCandle);
      }
    }

    // 4. Send the final list
    return res.status(200).json({
      success: true,
      data: candles,
    });

  } catch (err) {
    console.error('[getHistoricalCandles] Error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch candles',
    });
  }
};

