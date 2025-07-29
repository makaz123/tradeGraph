



const express=require('express');
const router=express.Router();
const {body}=require('express-validator');
const betController=require('../controllers/bet.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const {handleValidationErrors}=require('../middlewares/validation');
const {betQueue}=require('../queues/bet.queue')



//Route to place a bet
router.post('/place-bet',authMiddleware.authUser,[
    body('amount').notEmpty().withMessage('Amount is required').isNumeric().withMessage('Amount must be a number'),
    body('direction').notEmpty().withMessage('Direction is required').isIn(['UP', 'DOWN']).withMessage('Direction must be either UP or DOWN')
],handleValidationErrors,betController.placeBet)


//Route to get the liveRoundInfo
router.get('/live-round-info',authMiddleware.authUser,betController.getLiveRoundInfo)


//Route to get total bet placed
router.get('/alltrades',authMiddleware.authUser,betController.getAllTrades); 











module.exports=router





