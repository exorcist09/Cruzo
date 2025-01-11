import React from "react";
import { AccessTime, MonetizationOn, WorkHistory } from "@mui/icons-material";

const CaptainStats = () => {
  // Sample data
  const stats = {
    activeHours: "9 AM - 6 PM",
    totalMoneyMade: "₹1,50,000",
    totalTimeWorked: "450 hours",
  };

  return (
    <div className="py-10 px-6 bg-white shadow-lg flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">About You(Captain)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
        {/* Active Hours */}
        <div className="flex flex-col items-center bg-gray-100 p-4 rounded-lg shadow-md">
          <AccessTime className="text-blue-500 text-4xl mb-2" />
          <h3 className="text-lg font-semibold text-gray-700">Active Hours</h3>
          <p className="text-gray-600">{stats.activeHours}</p>
        </div>

        {/* Total Money Made */}
        <div className="flex flex-col items-center bg-gray-100 p-4 rounded-lg shadow-md">
          <MonetizationOn className="text-green-500 text-4xl mb-2" />
          <h3 className="text-lg font-semibold text-gray-700">Total Money Made</h3>
          <p className="text-gray-600">{stats.totalMoneyMade}</p>
        </div>

        {/* Total Time Worked */}
        <div className="flex flex-col items-center bg-gray-100 p-4 rounded-lg shadow-md">
          <WorkHistory className="text-purple-500 text-4xl mb-2" />
          <h3 className="text-lg font-semibold text-gray-700">Total Time Worked</h3>
          <p className="text-gray-600">{stats.totalTimeWorked}</p>
        </div>
      </div>
    </div>
  );
};

export default CaptainStats;
