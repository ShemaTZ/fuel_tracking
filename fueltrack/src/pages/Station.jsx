import React, { useState, useEffect } from 'react'

const Station = ({ stationId }) => {
  const [station, setStation] = useState(null)
  const [selectedFuel, setSelectedFuel] = useState(null)
  const [showDirections, setShowDirections] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Mock detailed station data
  const mockStationData = {
    id: 1,
    name: "Shell Gas Station",
    brand: "Shell",
    address: "123 Main Street, Downtown",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    phone: "(555) 123-4567",
    coordinates: { lat: 40.7589, lng: -73.9851 },
    distance: "0.5 miles",
    rating: 4.5,
    totalReviews: 247,
    isOpen: true,
    hours: {
      monday: "6:00 AM - 10:00 PM",
      tuesday: "6:00 AM - 10:00 PM",
      wednesday: "6:00 AM - 10:00 PM",
      thursday: "6:00 AM - 10:00 PM",
      friday: "6:00 AM - 11:00 PM",
      saturday: "7:00 AM - 11:00 PM",
      sunday: "7:00 AM - 10:00 PM"
    },
    fuels: [
      { 
        type: "Regular Gasoline", 
        price: 3.45, 
        available: true, 
        color: "var(--gasoline-color)",
        icon: "⛽",
        description: "87 Octane",
        lastUpdated: "2 minutes ago"
      },
      { 
        type: "Premium Gasoline", 
        price: 3.85, 
        available: true, 
        color: "var(--premium-color)",
        icon: "💎",
        description: "93 Octane",
        lastUpdated: "1 minute ago"
      },
      { 
        type: "Diesel", 
        price: 3.25, 
        available: true, 
        color: "var(--diesel-color)",
        icon: "🚛",
        description: "Ultra Low Sulfur",
        lastUpdated: "3 minutes ago"
      },
      { 
        type: "Ethanol E85", 
        price: 3.15, 
        available: false, 
        color: "var(--ethanol-color)",
        icon: "🌱",
        description: "85% Ethanol",
        lastUpdated: "5 minutes ago"
      }
    ],
    services: [
      { name: "ATM", available: true, icon: "🏧" },
      { name: "Car Wash", available: true, icon: "🧼" },
      { name: "Convenience Store", available: true, icon: "🏪" },
      { name: "Air Pump", available: true, icon: "💨" },
      { name: "Restroom", available: true, icon: "🚻" },
      { name: "Food Court", available: false, icon: "🍔" }
    ],
    amenities: ["WiFi", "24/7 Access", "Credit Cards Accepted", "Mobile Payments"],
    lastUpdated: "2 minutes ago",
    priceHistory: [
      { date: "Today", gasoline: 3.45, premium: 3.85, diesel: 3.25 },
      { date: "Yesterday", gasoline: 3.48, premium: 3.88, diesel: 3.28 },
      { date: "2 days ago", gasoline: 3.42, premium: 3.82, diesel: 3.22 }
    ]
  }

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStation(mockStationData)
      setIsLoading(false)
    }, 1000)
  }, [stationId])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full gasoline-bg flex items-center justify-center mx-auto mb-4 fuel-animation">
            <span className="text-white text-2xl">⛽</span>
          </div>
          <p className="text-gray-600">Loading station details...</p>
        </div>
      </div>
    )
  }

  if (!station) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😞</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Station Not Found</h2>
        <p className="text-gray-600">The station you're looking for doesn't exist.</p>
      </div>
    )
  }

  const getFuelIcon = (fuel) => fuel.icon || "⛽"
  const getStatusColor = (isOpen) => isOpen ? 'var(--accent-color)' : 'var(--danger-color)'
  const getStatusText = (isOpen) => isOpen ? 'Open' : 'Closed'

  const handleFuelSelect = (fuel) => {
    setSelectedFuel(fuel)
  }

  const handleGetDirections = () => {
    setShowDirections(!showDirections)
    // In a real app, this would open maps or navigation
    console.log('Getting directions to:', station.address)
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start space-x-4 mb-4 lg:mb-0">
            <div className="w-16 h-16 rounded-xl gasoline-bg flex items-center justify-center">
              <span className="text-white text-2xl">⛽</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{station.name}</h1>
              <p className="text-gray-600 mb-2">{station.address}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: 'var(--accent-color)' }}></span>
                  {station.distance}
                </span>
                <span className="flex items-center">
                  ⭐ {station.rating} ({station.totalReviews} reviews)
                </span>
                <span className="flex items-center">
                  📞 {station.phone}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div 
              className="px-4 py-2 rounded-lg text-sm font-medium text-white text-center"
              style={{ backgroundColor: getStatusColor(station.isOpen) }}
            >
              {getStatusText(station.isOpen)}
            </div>
            <button 
              onClick={handleGetDirections}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              🗺️ Get Directions
            </button>
          </div>
        </div>

        {/* Hours */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Operating Hours</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {Object.entries(station.hours).map(([day, hours]) => (
              <div key={day} className="flex justify-between">
                <span className="font-medium text-gray-700 capitalize">{day}:</span>
                <span className="text-gray-600">{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fuel Prices Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Current Fuel Prices</h2>
          <span className="text-sm text-gray-500">Updated {station.lastUpdated}</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {station.fuels.map((fuel, index) => (
            <div 
              key={index}
              className={`p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                selectedFuel?.type === fuel.type ? 'ring-2 ring-blue-500' : ''
              } ${
                fuel.available 
                  ? 'border-opacity-20 hover:border-opacity-40 hover:shadow-md' 
                  : 'border-opacity-10 bg-gray-50'
              }`}
              style={{
                borderColor: fuel.color,
                backgroundColor: fuel.available ? `${fuel.color}10` : 'transparent'
              }}
              onClick={() => handleFuelSelect(fuel)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{getFuelIcon(fuel)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">{fuel.type}</h3>
                    <p className="text-xs text-gray-500">{fuel.description}</p>
                  </div>
                </div>
                {!fuel.available && (
                  <span className="text-xs text-red-500 font-medium bg-red-100 px-2 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>
              
              {fuel.available ? (
                <div className="space-y-2">
                  <div className="price-glow">
                    <span className="text-2xl font-bold" style={{ color: fuel.color }}>
                      ${fuel.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">/gal</span>
                  </div>
                  <p className="text-xs text-gray-500">Updated {fuel.lastUpdated}</p>
                </div>
              ) : (
                <span className="text-sm text-gray-400">Currently Unavailable</span>
              )}
            </div>
          ))}
        </div>

        {/* Selected Fuel Details */}
        {selectedFuel && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">
              {selectedFuel.icon} {selectedFuel.type} Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium text-blue-700">Current Price:</span>
                <span className="ml-2 text-blue-600">${selectedFuel.price}/gal</span>
              </div>
              <div>
                <span className="font-medium text-blue-700">Description:</span>
                <span className="ml-2 text-blue-600">{selectedFuel.description}</span>
              </div>
              <div>
                <span className="font-medium text-blue-700">Last Updated:</span>
                <span className="ml-2 text-blue-600">{selectedFuel.lastUpdated}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Services & Amenities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Services */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Available Services</h3>
          <div className="grid grid-cols-2 gap-3">
            {station.services.map((service, index) => (
              <div 
                key={index}
                className={`p-3 rounded-lg border flex items-center space-x-3 ${
                  service.available 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <span className="text-xl">{service.icon}</span>
                <div className="flex-1">
                  <span className={`font-medium ${
                    service.available ? 'text-green-800' : 'text-gray-500'
                  }`}>
                    {service.name}
                  </span>
                  <div className={`text-xs ${
                    service.available ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {service.available ? 'Available' : 'Unavailable'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Station Amenities</h3>
          <div className="space-y-3">
            {station.amenities.map((amenity, index) => (
              <div key={index} className="flex items-center space-x-3 p-2">
                <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-green-600 text-sm">✓</span>
                </span>
                <span className="text-gray-700">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Price History */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Price History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 font-medium text-gray-700">Date</th>
                <th className="text-right py-3 font-medium text-gray-700">Gasoline</th>
                <th className="text-right py-3 font-medium text-gray-700">Premium</th>
                <th className="text-right py-3 font-medium text-gray-700">Diesel</th>
              </tr>
            </thead>
            <tbody>
              {station.priceHistory.map((day, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 text-gray-700">{day.date}</td>
                  <td className="py-3 text-right font-medium" style={{ color: 'var(--gasoline-color)' }}>
                    ${day.gasoline}
                  </td>
                  <td className="py-3 text-right font-medium" style={{ color: 'var(--premium-color)' }}>
                    ${day.premium}
                  </td>
                  <td className="py-3 text-right font-medium" style={{ color: 'var(--diesel-color)' }}>
                    ${day.diesel}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Directions Modal */}
      {showDirections && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Get Directions</h3>
              <button 
                onClick={() => setShowDirections(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-600 mb-4">{station.address}</p>
            <div className="space-y-2">
              <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                🍎 Apple Maps
              </button>
              <button className="w-full py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                📍 Google Maps
              </button>
              <button className="w-full py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                🧭 Waze
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Station
