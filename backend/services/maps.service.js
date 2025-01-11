const axios = require("axios");

module.exports.getAddressCoordinate = async (address) => {
  const apiKey = process.env.API_KEY;
  const url = ` https://maps.gomaps.pro/maps/api/geocode/json?address=${encodeURIComponent(
    address
  )}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data.status === "OK") {
      const location = response.data.results[0].geometry.location;
      return {
        latitute: location.lat,
        longitute: location.lng
      };
    } else {
      throw new Error("Unable to fetch Coordinates");
    }
  } catch (error) {
    console.log(error);
    throw error;
  }
};

module.exports.getDistanceTime = async ( origin, destination ) => {
  if (!origin || !destination) {
    throw new Error("Origin and Destination are required");
  }
  const apiKey = process.env.API_KEY;
  const url = `https://maps.gomaps.pro/maps/api/distancematrix/json?&origins=${encodeURIComponent(
    origin
  )}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

  try {
    const response = await axios.get(url);

    if (response.data.status === "OK") {
      const element = response.data.rows[0].elements[0];

      if (element.status === "ZERO_RESULTS") {
        throw new Error("No routes found between the given locations.");
      }
      return {
        distance: element.distance.text,
        duration: element.duration.text,
        distanceValue: element.distance.value,
        durationValue: element.duration.value,
      };
    } else {
      throw new Error("Failed to fetch distance and time");
    }
  } catch (error) {
    console.log("Error in getDistanceTime",error.message);
    throw error;
  }
};

module.exports.getSuggestion = async ( {input} ) => {
  if (!input) {
    throw new Error("Input query is required");
  }

  const apiKey = process.env.API_KEY;
  const url = `https://maps.gomaps.pro/maps/api/place/autocomplete/json?input=${encodeURIComponent(
    input
  )}&key=${apiKey}`;

  try {
    const response = await axios.get(url);
    if (response.data.status === "OK"){
      return response.data.predictions;
    } else{
      throw new Error("Unable to fetch Suggestions")

    }
  } catch (error) {
    console.log("Error in getSuggestion".error.message);
    throw error;
  }
};
