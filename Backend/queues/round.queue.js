


const {Queue}=require('bullmq');
const{connection}=require('../config/redis');


const roundQueue=new Queue('round',{connection,
    defaultJobOptions:{
        removeOnComplete:true,
        removeOnFail:true
    }
})
module.exports={roundQueue};