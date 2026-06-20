const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    bookingId:String,
    amount:Number,
    paymentStatus:String
});

module.exports = mongoose.model("Payment", paymentSchema);