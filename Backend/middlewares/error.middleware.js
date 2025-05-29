



const errorHandler=(err,req,res,next)=>{
    let message=err?.message || "Internal Sever error";
    let statusCode=err?.statusCode || 500;

    res.status(statusCode).json({
        message,
        stack:err.stack,
        statusCode
    })
  
}
module.exports=errorHandler
