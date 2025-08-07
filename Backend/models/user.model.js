const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    phoneNumber: {
        type: String,
        required: true,
        unique: true,
        index: true,
        validate: {
            validator: function (v) {
                return /^\d{10}$/.test(v); // Only 10 digits
            },
            message: 'Phone number must be 10 digits',
        },
    },
    password: {
        type: String,
        required: true,
        minlength: [6, 'Password must be at least 6 characters long'],
        maxLength:[12,'Password must be atmost 12 characters long'],
        validate:{
            validator:function(v){
               return /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/.test(v);
            },
            message:'Password must contains Numbers and Alphabets'
        }
    },
    referralCode: {
        type: String,
        index: true,
        unique: true,
        sparse: true,
    },
    referredBy:{
        type:String,
        index:true,
        sparse:true,


    }


}, { timestamps: true });

// Pre-save hook to hash password(pre hooks with all objects)
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Method to compare passwords(methods work with specific object using this keyword)
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};


//Access Token for 15 minutes
userSchema.methods.generateAccessToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { expiresIn: '120m' })
}


//Refresh Token for 7 days
userSchema.methods.generateRefreshToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' })


}

//Generate Referral code for user
userSchema.methods.generateReferralCode=function(){
    return Math.random().toString(36).substring(2,15);


}










const User = mongoose.models.User || mongoose.model('User', userSchema);
module.exports = User;
