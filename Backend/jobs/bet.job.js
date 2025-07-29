// bet.job.js

// 1️ Import the Queue
const {betQueue} = require('../queues/bet.queue');

// 2 Create a job that adds a new task to the queue and this function will be called by controllers
//data is coming from the controller

const addjobToBetQueue =async(data)=>{
    await betQueue.add('betJob',data,{
        removeOnComplete:true,
        attempts:3,
        backoff: {
            type: 'exponential', 
            delay: 5000         
        }

    })

}
module.exports={addjobToBetQueue};







