const Razorpay = require("razorpay");

const instance = new Razorpay({
  key_id: "rzp_test_12345",
  key_secret: "secret12345"
});

module.exports = instance;