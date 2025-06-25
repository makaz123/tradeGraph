

const {candleQueue}=require('../queues/candle.queue');


//Function to schedule a recurring job to generate a new candle every minute
const candleJob=async()=>{
    try{
        //Add a job to the queue with a specific name and options generateCandle is the name of the job and {} is the data that we are passing to the job
         await candleQueue.add('generateCandle',{},{
            repeat:{
                every:60*1000, //Run every 60 seconds
            },
            jobId:'generate-candle-every-minute' //Unique ID to prevent duplicates
        });
        console.log('Candle job scheduled to repeat every minute.');
    }catch(error){
        console.error('Failed to schedule candle job:',error.message);
    }
};



module.exports={candleJob}
