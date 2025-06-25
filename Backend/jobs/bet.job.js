// bet.job.js

// 1️ Import the Queue
const betQueue = require('../queues/bet.queue');

// 2 Create a job that adds a new task to the queue
const betJob = async (data) => {
    //  Add a job to the queue with the name 'placeBetJob'
    //The data parameter contains the bet information 
    //This data is generated from the frontend when a user places a bet 

    await betQueue.add('placeBetJob', data);
    //This queue will only have two things ?? only the job name and the data that we are passing to the job ?
    //Yes, that's correct! The job name is 'placeBetJob' and the data is the bet information from the frontend.

};


module.exports = { betJob };



