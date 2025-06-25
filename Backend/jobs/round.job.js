

//This file is responsible for scheduling the round job to run every minute 

const {roundQueue}=require('../queues/round.queue');

const roundJob=async()=>{
    try{

        //round is the name of the job
        await roundQueue.add('round',{},{
            repeat:{
                every:60*1000,

            }
        })
        console.log('Round Job scheduled to repeat every minute')

    }
    catch(error){
        console.error(`Failed to schedule round job :${error?.message}`);
    }
}
module.exports={roundJob};