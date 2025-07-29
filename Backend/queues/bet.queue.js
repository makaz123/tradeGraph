
const {Queue}=require('bullmq');
const {connection}=require('../config/redis');

//Here we are creating a queue for handling bets placed by users
//The betQueue will be used to process bets in a round of the game


const betQueue=new Queue('betQueue',{
    connection,
    defaultJobOptions:{
        removeOnComplete:true,
        removeOnFail:true
    }
})

module.exports={betQueue};
