const mongoose=require('mongoose');


module.exports.connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`Connected to the database successfully`)

    }
    catch(error){
        console.log(`Error connecting to the database ${error?.message}`)
    }
}