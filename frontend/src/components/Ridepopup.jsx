import React from "react";
import { LocationOn, AttachMoney, Directions } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Ridepopup = () => {
  return (
    <div>
      <div className=" py-10 px-6 bg-white shadow-lg flex flex-col   mx-16 items-center ">
        <div className=" ml-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 ml-10">
            You got a Ride
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-6 ">
            {/* Passenger's Information */}
            <div className="text-gray-700 text-center sm:text-left">
              <p className="text-lg mb-1 flex items-center gap-2">
                <LocationOn className="text-blue-500" /> Pickup: Charminar,
                Hyderabad
              </p>
              <p className="text-lg flex items-center gap-2">
                <Directions className="text-purple-500" /> Destination: Hitech
                City, Hyderabad
              </p>
              <p className="text-lg mb-1 flex items-center gap-2">
                <AttachMoney className="text-green-500" /> Price: ₹500
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3">
          <Link
            to="/captainriding"
            className="bg-green-600 px-3 py-2 border-green-600 m-3 rounded text-white font-bold mr-3 "
          >
            Accept
          </Link>
          <button className="bg-yellow-500 px-3 py-2 border-yellow-500 rounded text-black font-bold ml-3  ">
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ridepopup;
