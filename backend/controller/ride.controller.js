const { validationResult } = require("express-validator");
const rideService = require("../services/ride.service");

module.exports.createRide = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ message: "Errors found", errors: errors.array() });
  }

  const { userId, pickup, destination, vehicleType } = req.body;

  try {
    const ride = await rideService.createRide({
      user: req.user._id,
      pickup,
      destination,
      vehicleType,
    });

    return res.status(201).json(ride);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: error.message, message: "Erorr is here" });
  }
};

module.exports.getFare = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res
      .status(400)
      .json({ message: "Errors found", errors: errors.array() });
  }

  const { pickup, destination } = req.query;

  try {
    const fare = await rideService.getFare({
      pickup,
      destination,
    });
    return res.status(200).json(fare);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: error.message, message: "Erorr is here" });
  }
};
