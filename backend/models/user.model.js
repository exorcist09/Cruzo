const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// how the user will look in db
const userSchema = new mongoose.Schema({
  fullName: {
    firstName: {
      type: String,
      required: true,
      minlength: [3, "First Name should be 3 character long"],
    },
    lastName: {
      type: String,
      minlength: [3, "First Name should be 3 character long"],
    },
  },
  email: {
    type: String,
    require: true,
    lowercase:true,
    minlength: [5, "Email must be at least 5 Character long"],
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  socketId: {
    type: String,
  },
  // socket id to share real time connection data to user of captain and vice versa
});

userSchema.methods.generateAuthToken = function () {
  const token = jwt.sign({ _id: this.id }, process.env.JWT_SECRET,{
    expiresIn:'24h'
  });
  return token;
};

// comparing the password
userSchema.methods.comparePassword =async function(password){
    return await bcrypt.compare(password,this.password);
}

// converting the passowrd to 10 digit hash
userSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,10);
}

// userModel --> converting the userSchema into Model
const userModel = mongoose.model('user',userSchema);
module.exports =userModel;

