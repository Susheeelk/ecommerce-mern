import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        match: [/^[6-9]\d{9}$/, "Please enter a valid phone number"]
    },
    image: {
        type: String,
        default: ""
    },
    isVerify: {
        type: Boolean,
        default: false
    },
    type: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    otp: {
        type: String
    },
    otpExpire: {
        type: Date
    },
    isResetVerify: {
        type: Boolean,
        default: false
    },
    // ye feature h koi password 5 bar galat dalta h to kuchh second ke liye account ban ya suppend ho jayega
    loginAttempts: {
        type: Number,
        default: 0
    },
    lockUntil: {
        type: Date
    },
    // ...existing fields
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
})


// check if account is locked
userSchema.methods.isLocked = function () {
    return !!(this.lockUntil && this.lockUntil > Date.now());
};

const User = mongoose.model('User', userSchema)
export default User