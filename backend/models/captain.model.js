const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const captainSchema = new mongoose.Schema({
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
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    minlength: [5, "Email must be at least 5 Character long"],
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
  status: {
    type: String,
    enum: ["active", "inactive"],
    deafult: "inactive",
  },
  vehicle: {
    color: {
      type: String,
      required: true,
      minLength: [3, "Color must be 3 character long"],
    },
    plate: {
      type: String,
      required: true,
      minLength: [1, "plate must be 1  character long"],
    },
    capacity: {
      type: Number,
      required: true,
      minLength: [1, "Capacity must be at least 1"],
    },
    vehicleType: {
      type: String,
      require: true,
      enum: ["car", "motorcycle", "auto"],
    },
    // location: {
    //   latitute: {
    //     type: Number,
    //   },
    //   longitute: {
    //     type: Number,
    //   },
    // },
  },
});


captainSchema.methods.generateAuthToken=function(){
  const token = jwt.sign({ _id: this.id }, process.env.JWT_SECRET,{
    expiresIn:'24h'
  });
  return token;

}
captainSchema.methods.comparePassword =async function(password){
    return await bcrypt.compare(password,this.password);
}

// converting the passowrd to 10 digit hash
captainSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,10);
}



const captainModel = mongoose.model('captain',captainSchema);
module.exports =captainModel;
