// src/HomePage.js
import React, { useState } from "react";
import { Button, TextField, Typography } from "@mui/material";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import VehicleSection from "../components/Vehiclesection";
import Enhanced from "../components/Enhanced";
import bike from "../assets/bike.png";
import Sedan from "../assets/sedan.png";
import auto from "../assets/auto.png";
import axios from "axios";

const cars = [
  {
    name: "Toyota Etios",
    time: "40 mins",
    image: Sedan,
  },
  {
    name: "Auto",
    time: "40 mins",
    image: auto,
  },
  {
    name: "Pulsar 120",
    time: "60 mins",
    image: bike,
  },
];

const Start = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [travelTime, setTravelTime] = useState("");
  const [fare, setFare] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Source:", source);
    console.log("Destination:", destination);
    console.log("Travel Time:", travelTime);
  };

  async function findTrip() {
    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/rides/getfare`,
      {
        params: {
          pickup: source,
          destination: destination,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    setFare(response.data);
  }

  return (
    <div className="flex flex-col h-screen">
      <Navbar />

      {/* Hero Section */}
      <main className="pt-20 pb-20 flex-grow flex flex-col justify-center items-center bg-white">
        <h2 className="text-4xl font-bold mb-4">Get a ride in minutes</h2>
        <p className="text-lg mb-8">Wherever you are, we'll be there.</p>
      </main>

      {/* Form Section */}
      <div className="flex h-screen px-[10%] pb-10">
        <div className="w-1/2 p-8">
          <div className="flex justify-center">
            <h2 className="font-bold text-xl mb-5">Schedule a Pickup</h2>
          </div>

          <form
            className="flex-col m-auto items-center justify-center space-y-4 w-[60%]"
            onSubmit={handleSubmit}
          >
            <div>
              <TextField
                fullWidth
                label="Source"
                variant="outlined"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>

            <div>
              <TextField
                fullWidth
                label="Destination"
                variant="outlined"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div>
              <TextField
                fullWidth
                label="Time of Pickup"
                type="time"
                variant="outlined"
                value={travelTime}
                onChange={(e) => setTravelTime(e.target.value)}
              />
            </div>

            <Button variant="contained" color="primary" type="submit">
              Schedule
            </Button>
          </form>
        </div>

        {/* Map Section */}
        <div className="w-1/2 flex items-center justify-center">
          <div className="w-full h-full max-w-3xl max-h-3xl bg-gray-300 flex items-center justify-center rounded-[7%]">
            <iframe
              className="w-full h-full rounded-2xl"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.1880959189!2d78.2676092312839!3d17.41234847869825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccbc68b89311df%3A0x35dd84840a9df157!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1616264562457!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Vehicle section */}
      <VehicleSection cars={cars} fare={fare} />

      {/* Enhanced section */}
      <Enhanced />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Start;
