import React from 'react'

const Enhanced = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-6">
    {/* Header Section */}
    <header className="text-center max-w-4xl mx-auto mb-10">
      <h1 className="text-4xl font-bold mb-4">Experience comfort and safety on wheels with exclusive savings</h1>
      <p className="text-gray-300 text-lg">
        Unlock the pinnacle of comfortable travel with us. Plus, take advantage of our exclusive savings to make your rides.
      </p>
    </header>

    {/* Promotions Section */}
    <section className="grid md:grid-cols-2 gap-6 mb-10">
      {/* Promotion 1 */}
      <div className="relative bg-cover bg-center rounded-lg h-60" style={{ backgroundImage: "url('https://via.placeholder.com/300')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center p-6 rounded-lg">
          <span className="bg-green-600 text-xs px-3 py-1 rounded-full w-max">Valid only on 10 Feb - 29 Feb 2024</span>
          <h2 className="text-2xl font-bold mt-4">Experience the Holidays with Our Festive Promotions</h2>
          <p className="text-xl font-semibold mt-2">40% <span className="text-sm">With Terms and Conditions</span></p>
        </div>
      </div>

      {/* Promotion 2 */}
      <div className="relative bg-cover bg-center rounded-lg h-60" style={{ backgroundImage: "url('https://via.placeholder.com/300')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center p-6 rounded-lg">
          <span className="bg-green-600 text-xs px-3 py-1 rounded-full w-max">Valid only on 10 Feb - 29 Feb 2024</span>
          <h2 className="text-2xl font-bold mt-4">Experience the Holidays with Our Festive Promotions</h2>
          <p className="text-xl font-semibold mt-2">45% <span className="text-sm">With Terms and Conditions</span></p>
        </div>
      </div>
    </section>

    {/* Additional Features Section */}
    <section className="grid md:grid-cols-2 gap-6 mb-10">
      {/* Reserve Section */}
      <div className="relative bg-cover bg-center rounded-lg h-60" style={{ backgroundImage: "url('https://via.placeholder.com/300')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center p-6 rounded-lg">
          <h2 className="text-2xl font-bold">Reserve Your Luxurious Journey Today!</h2>
          <p className="text-lg mt-2">Embark on a Stylish and Comfortable Ride with Our Exclusive Fleet</p>
          <button className="mt-4 bg-green-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-green-700">Booking Now</button>
        </div>
      </div>

      {/* Curated and Chauffeurs Section */}
      <div className="grid gap-4">
        {/* Curated Cars */}
        <div className="relative bg-cover bg-center rounded-lg h-28" style={{ backgroundImage: "url('https://via.placeholder.com/300')" }}>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center p-6 rounded-lg">
            <h3 className="text-lg font-semibold">Curated Luxury Car Options</h3>
          </div>
        </div>
        {/* Chauffeurs */}
        <div className="relative bg-cover bg-center rounded-lg h-28" style={{ backgroundImage: "url('https://via.placeholder.com/300')" }}>
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center p-6 rounded-lg">
            <h3 className="text-lg font-semibold">Experienced Chauffeurs for a Seamless Ride</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
  )
}

export default Enhanced
