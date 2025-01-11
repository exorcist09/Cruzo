const captainModel = require("../models/captain.model");
const captainService = require("../services/captain.service");

const { validationResult } = require("express-validator");

// register
module.exports.registerCaptain = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { fullName, email, password, vehicle } = req.body;

  const isCaptainAlreadyExist = await captainModel.findOne({ email });
  if (isCaptainAlreadyExist) {
    return res.status(400).json({ message: "Captain Already Exists" });
  }

  const hashedPassword = await captainModel.hashPassword(password);

  //   creating the captain
  const captain = await captainService.createCaptain({
    firstName: fullName.firstName,
    lastName: fullName.lastName,
    email,
    password: hashedPassword,
    color: vehicle.color,
    plate: vehicle.plate,
    capacity: vehicle.capacity,
    vehicleType: vehicle.vehicleType,
  });

  const token = captain.generateAuthToken();
  res.status(201).json({ token, captain });
};

// login
module.exports.loginCaptain = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body;
  const captain = await captainModel.findOne({ email }).select("+password");

  if (!captain) {
    return res.status(401).json({ message: "Invalid Email or Password" });
  }
  const isMatch = await captain.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid Email or Password" });
  }

  const token = captain.generateAuthToken();
  res.cookie("token", token);
  res.status(200).json({ token, captain });
};

// geting profiles
module.exports.getCaptainProfile = async (req, res, next) => {
  res.status(200).json(req.captain);
};

// logout
module.exports.logoutCaptain = async (req, res, next) => {
  // finding the logintoken
  const token = req.cookie.token || req.header.authorization.split(" ")(1);
  // blacklistitng that token
  await blacklistTokenModel.create({ token });
  // clearing the cookies
  res.clearCookie("token");
  res.status(200).json({ message: "Logout successful" });
};
