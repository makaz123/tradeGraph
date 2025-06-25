
const Round=require('../models/round.model');
const {generateRoundId}=require('../utils/roundIdGenerator');
const errorHandler=require('../utils/error.utils')



const createRound=async()=>{

    try{
        const roundId=generateRoundId();
        const startTime=new Date();
        //Round duration is of 1 minute
        const endTime=new Date(startTime.getTime() + 60*1000);
        const round=await Round.create({
            roundId,
            startTime,
            endTime,
            status:'ongoing'
        });
        return round;



    }
    catch(error){
         throw new errorHandler(error?.message,500);

    }
}
module.exports={createRound};