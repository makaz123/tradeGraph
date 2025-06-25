

//Here we are creating a queue for handling queue for candle generation from producer
const {Queue}=require('bullmq');
const {connection}=require('../config/redis');



const candleQueue=new Queue('candleQueue',{
    connection,
    defaultJobOptions:{
        removeOnComplete:true,
        removeOnFail:true
    }
});

module.exports={candleQueue};