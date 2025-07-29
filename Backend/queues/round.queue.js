


const {Queue}=require('bullmq');
const{connection}=require('../config/redis');


const roundQueue=new Queue('roundQueue',{connection,
    defaultJobOptions:{
        removeOnComplete:true,
        removeOnFail:true
    }
})
module.exports={roundQueue};