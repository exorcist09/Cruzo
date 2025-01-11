const express = require("express");
const router = express.Router();
const { body, query } = require("express-validator");
const rideController = require("../controller/ride.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
  "/create",

  authMiddleware.authUser,
  body("pickup").isString().isLength({ min: 3 }).withMessage("Invalid pickup"),

  body("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination"),

  body("vehicleType")
    .isString()
    .isIn(["car", "bike", "auto"])
    .withMessage("Invalid Vehicle Type"),
  rideController.createRide
);
router.post(
  "/getfare",
  query("destination")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid destination query"),

  query("pickup")
    .isString()
    .isLength({ min: 3 })
    .withMessage("Invalid pickup query"),
  authMiddleware.authUser,
  rideController.getFare
);

module.exports = router;
