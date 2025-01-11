import React, { useState } from "react";
import RideModal from "./RideModal";


const VehicleSection = ({ fare }) => {
  const [isModalOpen, setModalOpen] = useState(false);

  const sampleVehicle = {
    type: "Car",
    image: "https://via.placeholder.com/300", // Replace with a valid image URL
  };
  return (
    <div className="bg-gray-900 text-white p-6">
      <div className="flex justify-around">
        <h1 className="text-3xl font-bold text-center mb-6">
          Choose from the available Rides
        </h1>
      </div>

      <div className="flex justify-around">
        {/* car */}
        <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage: `url("https://via.placeholder.com/300")`, // Replace with your car image URL
            }}
          ></div>

          <div className="p-4 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Carzo Car</h2>
              <p className="text-sm text-gray-500">8 mins away</p>
              <p className="text-xl font-bold text-green-600">₹{fare.car}</p>
            </div>

            <button
              className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
              onClick={() => setModalOpen(true)}
              
            >
              Go
            </button>
          </div>
        </div>
        {/* bike */}
        <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage: `url("https://via.placeholder.com/300")`, // Replace with your car image URL
            }}
          ></div>

          <div className="p-4 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Cruzo bike</h2>
              <p className="text-sm text-gray-500">10 mins away</p>
              <p className="text-xl font-bold text-green-600">₹{fare.bike}</p>
            </div>

            <button
              className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
              onClick={() => setModalOpen(true)}
              
            >
              Go
            </button>
          </div>
        </div>
        {/* auto */}
        <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage: `url("https://via.placeholder.com/300")`, // Replace with your car image URL
            }}
          ></div>

          <div className="p-4 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-gray-800">Cruzo auto</h2>
              <p className="text-sm text-gray-500">5 mins away</p>
              <p className="text-xl font-bold text-green-600">₹{fare.auto}</p>
            </div>

            <button
              className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
              onClick={() => setModalOpen(true)}
              
            >
              Go
            </button>
          </div>
        </div>

        <RideModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          vehicle={sampleVehicle}
          pickup="MG Road, Bangalore"
          destination="Koramangala, Bangalore"
          price="250"
        />
      </div>
    </div>
  );
};

export default VehicleSection;
