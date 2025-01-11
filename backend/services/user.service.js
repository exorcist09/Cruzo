const userModel = require("../models/user.model");


// this fucntion accepts the things mentioned from the request and do few checks 
module.exports.createUser = async ({
  firstName,
  lastName,
  email,
  password,
}) => {
  // 1st check
  if (!firstName || !email || !password) {
    throw new Error("All fields are required");
  }
  
  // creating the user in database according to userModel
  const user = userModel.create({
    fullName: {
      firstName,
      lastName,
    },
    email,
    password,
  });
  return user;
};
