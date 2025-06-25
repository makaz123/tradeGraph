const rateLimit = require('express-rate-limit');


//The general rate Limiter for all APIs
const generalApiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100, // Max 100 requests per IP
    message: {
        success: false,
        message: "Too many requests from this IP, please try again in 15 minutes"
    },
    standardHeaders: 'draft-7', // Recommended setting
    legacyHeaders: false, // Disable X-RateLimit-* headers
});


//The stricter rate Limiter for sensitive actions like sending OTPS or logging in 
const sensitiveApiLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    limit: 10, // Max 10 requests per IP
    message: {
        success: false,
        message: "Too many attempts for this action, please try again after 5 minutes"
    },
    standardHeaders: 'draft-7',
    legacyHeaders: false,
});


module.exports = {
    generalApiLimiter,
    sensitiveApiLimiter
}; 