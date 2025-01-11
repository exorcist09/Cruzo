const rideModel = require("../models/ride.model");
const mapService = require("../services/maps.service");
const crypto = require("crypto");

// calculate fare
const getFare = async (pickup, destination) => {
  if (!pickup || !destination) {
    throw new Error("Pickup and destination are required");
  }
  const distanceTime = await mapService.getDistanceTime(pickup, destination);

  const baseFare = {
    auto: 8,
    car: 15,
    bike: 10,
  };
  const perKmRate = {
    auto: 5,
    car: 15,
    bike: 8,
  };
  const perMinRate = {
    auto: 2,
    car: 4,
    bike: 3,
  };
  console.log(distanceTime);

  const fare = {
    auto: Math.round(
      baseFare.auto +
        (distanceTime.distanceValue / 1000) * perKmRate.auto +
        (distanceTime.durationValue / 60) * perMinRate.auto
    ),

    car: Math.round(
      baseFare.car +
        (distanceTime.distanceValue / 1000) * perKmRate.car +
        (distanceTime.durationValue / 60) * perMinRate.car
    ),

    bike: Math.round(
      baseFare.bike +
        (distanceTime.distanceValue / 1000) * perKmRate.bike +
        (distanceTime.durationValue / 60) * perMinRate.bike
    ),
  };

  return fare;
};
module.exports.getFare = getFare;

const getOtp = (num) => {
  const generateOtp = (num) => {
    const otp = crypto
      .randomInt(Math.pow(10, num - 1), Math.pow(10, num))
      .toString();
  };
  return generateOtp(num);
};

module.exports.createRide = async ({
  user,
  pickup,
  destination,
  vehicleType,
}) => {
  if (!user || !pickup || !destination || !vehicleType) {
    throw new Error("All fields are required");
  }

  const fare = await getFare(pickup, destination);
  console.log(fare);

  const ride = rideModel.create({
    user,
    pickup,
    destination,
    otp: getOtp(6),
    fare: fare[vehicleType],
  });
  return ride;
};
