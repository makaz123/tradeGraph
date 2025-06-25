const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const userController = require('../controllers/user.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const { sensitiveApiLimiter, generalApiLimiter } = require('../middlewares/rateLimiter')

const { handleValidationErrors } = require('../middlewares/validation')
//Register User
router.post('/register', sensitiveApiLimiter, [
    body('phoneNumber')
        .notEmpty()
        .withMessage('Phone Number is required')
        .isMobilePhone()
        .trim(),

    body('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('confirmPassword')
        .notEmpty()
        .withMessage('Confirm password is required')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        })
], handleValidationErrors, userController.userRegister);


//Refresh Token
router.post('/refresh-token', generalApiLimiter, userController.refreshToken)



//Login User
router.post('/login', sensitiveApiLimiter, [
    body('phoneNumber').notEmpty().withMessage('Phone Number is required').trim().toLowerCase(),
    body('password').notEmpty().withMessage('Password is required').isLength(6).withMessage('Password must be atleast 6 characters long')

], handleValidationErrors, userController.userLogin)


//Profile
router.get('/profile', generalApiLimiter, authMiddleware.authUser, userController.userProfile)


// //Logout
router.get('/logout', generalApiLimiter, authMiddleware.authUser, userController.userLogout)



module.exports = router;