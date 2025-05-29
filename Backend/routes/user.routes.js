const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

//Register User
router.post('/', [
    body('name')
        .notEmpty()
        .withMessage('Name is required')
        .trim(),
    body('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please enter a valid email')
        .trim()
        .toLowerCase(),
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
]);

//Login User
router.post('/login',[
    body('email').notEmpty().withMessage('Email is required').trim().toLowerCase(),
    body('password').notEmpty().withMessage('Password is required').isLength(6).withMessage('Password must be atleast 6 characters long')   
    
])


//Profile



module.exports = router;