
const Redis=require('ioredis')

const redis=new Redis({
    host:process.env.REDIS_HOST,
    port:process.env.REDIS_PORT,
  
    password:process.env.REDIS_PASSWORD,
    db:process.env.REDIS_DB

})
redis.on('connect',()=>{
    console.log('Redis Connected')
})

redis.on('error',(err)=>{
    console.log('Redis Error','err?.message')
})