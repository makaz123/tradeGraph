

const cookie=require('cookie');
const jwt=require('jsonwebtoken');
const JWT_SECRET=process.env.JWT_SECRET;


module.exports=(socket,next)=>{
    const cookieHeader=socket.handshake.headers?.cookie;
    if(!cookieHeader){
        return next(new Error('Unauthorized:No cookies found'));
    }
    const cookies=cookie.parse(cookieHeader);
    const token=cookies?.accessToken;
    if(!token){
        return next(new Error('Unauthorized:No access token found'));
    }
    jwt.verify(token,JWT_SECRET,(err,decoded)=>{
        if(err){
            return next(new Error('Unauthorized:Invalid access token'));
        }
        
        socket.userId=decoded.userId;
       

        next();
    });
}