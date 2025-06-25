
//Steps in worker

const {Worker}=require('bullmq');
const {roundQueue}=require('../queues/round.queue');
const {createRound}=require('../services/round.service');
const {connection}=require('../config/redis');
const {redis}=require('../config/redis');



const roundWorker=async(io)=>{
    try{
        const worker=new Worker('roundQueue',async(job)=>{
            
            if(job.name=='round'){
                const round=await createRound();
                console.log(`Round created successfully :${round?.roundId}`);
    

            }

         
            //Emit the roundId to the client that are connected to the 
            io.emit('roundCreated',
                {
                    roundId:round?.roundId,
                    startTime:round?.startTime,
                    endTime:round?.endTime,
                    status:round?.status
                }
            )
            //Now we need to set the roundId to the redis
            await redis.set(`round:${round?.roundId}`,JSON.stringify(round));
            await redis.expire(`round:${round?.roundId}`,60*1000);



            
            //Emit the roundId to the client that are newly connected to the server
            io.on('connection',(socket)=>{

                socket.emit('latestRound')
                


            })




        })

    }
    catch(error){
        console.error(`Failed to start round worker :${error?.message}`);
    }
}
