import React from "react";
import { Link } from "react-router-dom";

const RideModal = ({
  isOpen,
  onClose,
  vehicle,
  pickup,
  destination,
  price,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Modal Content */}
        <div className="flex flex-col items-center">
          {/* Vehicle Image */}
          <div
            className="h-40 w-full bg-cover bg-center rounded-lg mb-4"
            style={{
              backgroundImage: `url(${vehicle.image || "placeholder.jpg"})`,
            }}
          ></div>

          {/* Vehicle Type */}
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            {vehicle.type || "Vehicle"}
          </h2>

          {/* Ride Details */}
          <div className="w-full space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Pickup Location:</p>
              <p className="font-semibold text-gray-800">{pickup}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Destination:</p>
              <p className="font-semibold text-gray-800">{destination}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Price:</p>
              <p className="font-bold text-green-600">₹{price}</p>
            </div>
          </div>

          {/* Confirm Ride Button */}
          <Link
            className="mt-6 w-full bg-green-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600"
            onClick={() => {
              onClose();
            }}
            to="/riding"
          >
            Confirm Ride
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RideModal;
