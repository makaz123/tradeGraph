const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const { connectDb } = require('./config/db');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');


const rateLimit = require('express-rate-limit');
const cors = require('cors');
const errorHandler = require('./middlewares/error.middleware');
const userRoutes=require('./routes/user.routes');
const otpRoutes=require('./routes/otp.routes')
const candleRoutes=require('./routes/candle.routes')
const { generalApiLimiter } = require('./middlewares/rateLimiter');

// Connect to database
connectDb();

// Allowed CORS origins
const allowedOrigins = process.env.CORS_ORIGIN.split(',');

// Security & parsing middlewares
app.use(helmet()); // Secure HTTP headers
app.use(morgan('dev')); // Logging requests
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(cookieParser()); // Parse cookies

// Apply the general rate limiter to all requests
app.use(generalApiLimiter);

// CORS setup
app.use(cors({
    origin: function (origin, callback) {
        // Allow Postman, curl, or same-origin (no origin)
        if (!origin) {
            callback(null, true);
            return;
        }

        // Check if origin is in the allowed list
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true, // Allow cookies and auth headers
}));

//Routes
app.use('/users',userRoutes)
app.use('/otp',otpRoutes)
app.use('/candles',candleRoutes);




// Error handling middleware - should be last
app.use(errorHandler);

module.exports = app;
