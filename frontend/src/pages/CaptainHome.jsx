import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import CaptainStats from "../components/CaptainStats";
import Ridepopup from "../components/Ridepopup";

const CaptainHome = () => {
  return (
    <div>
      <Navbar />
      {/* Map Section */}
      <div className="relative bg-blue-300 h-80">
        <iframe
          className="w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.1880959189!2d78.2676092312839!3d17.41234847869825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccbc68b89311df%3A0x35dd84840a9df157!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1616264562457!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          title="Google Map"
        ></iframe>
      </div>
      {/* Middle Section: Meet Your Passenger */}
      <Ridepopup />
      <CaptainStats />
      <Footer />
    </div>
  );
};

export default CaptainHome;
