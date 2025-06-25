const Candle=require('../models/candle.model');
const errorHandler=require('../middlewares/error.middleware');


exports.getHistoricalCandles=async(req,res,next)=>{
    try{
        const days=parseInt(req.query.days || 2);
        //Calculate a unix timestamp in seconds for the cutoff data
        const from=Math.floor(Date.now()/1000)-days*24*60*60;
        //Fetch two days candles from the database
        const candles=await Candle.find({time:{$gte:from}}).sort({time:1});

        res.status(200).json({
            success:true,
            data:candles
        })
    

    }
    catch(error){
        next(error);
    }
}