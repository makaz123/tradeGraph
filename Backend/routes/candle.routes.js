
const express=require('express');
const router=express.Router();
const {validate}=require('../middlewares/validation');
const candleController=require('../controllers/candle.controller')


//Define the route for historical Candles
router.get('/historicalCandles',candleController.getHistoricalCandles);;

module.exports=router;