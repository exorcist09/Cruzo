import React from "react";

const LiveRiding = () => {
  return (
    <div>
      <p className="text-4xl font-bold flex justify-center mt-10">Live </p>
      <div className="flex justify-center gap-10 mt-10">
        <p className="font-bold text-3xl">4 KM Away</p>
        <button className="bg-green-600 rounded border-green-600 p-3 font-bold text-white shadow-lg">
          Complete Ride
        </button>
      </div>
      <div className=" flex mx-auto mt-32 w-[90%]  h-96">
        <iframe
          className="w-full h-full border rounded-xl "
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.1880959189!2d78.2676092312839!3d17.41234847869825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bccbc68b89311df%3A0x35dd84840a9df157!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1616264562457!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
          title="Google Map"
        ></iframe>
      </div>
    </div>
  );
};

export default LiveRiding;
