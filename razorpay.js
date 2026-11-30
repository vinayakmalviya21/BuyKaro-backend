const dotenv = require("dotenv");
const razorpay = require("razorpay");

dotenv.config();

let instance = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    instance = new razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
} else {
    console.warn("Warning: RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is not configured in environment variables.");
}

module.exports = instance;
