import React, { useState } from 'react'

const StationCard = ({ station, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false)

  // Mock data for demonstration - replace with actual station data
  const mockStation = {
    id: 1,
    name: "Shell Gas Station",
    address: "123 Main Street, Downtown",
    distance: "0.5 miles",
    rating: 4.5,
    isOpen: true,
    fuels: [
      { type: "Gasoline", price: 3.45, available: true, color: "var(--gasoline-color)" },
      { type: "Premium", price: 3.85, available: true, color: "var(--premium-color)" },
      { type: "Diesel", price: 3.25, available: true, color: "var(--diesel-color)" },
      { type: "Ethanol", price: 3.15, available: false, color: "var(--ethanol-color)" }
    ],
    services: ["ATM", "Car Wash", "Convenience Store", "Air Pump"],
    lastUpdated: "2 minutes ago"
  }

  const currentStation = station || mockStation

  const getFuelIcon = (fuelType) => {
    switch (fuelType.toLowerCase()) {
      case 'gasoline': return '⛽'
      case 'premium': return '💎'
      case 'diesel': return '🚛'
      case 'ethanol': return '🌱'
      default: return '⛽'
    }
  }

  const getStatusColor = (isOpen) => {
    return isOpen ? 'var(--accent-color)' : 'var(--danger-color)'
  }

  const getStatusText = (isOpen) => {
    return isOpen ? 'Open' : 'Closed'
  }

  return (
    <div 
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 cursor-pointer station-pulse ${isHovered ? 'transform scale-105' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect && onSelect(currentStation)}
      style={{
        boxShadow: isHovered ? 'var(--shadow-lg)' : 'var(--shadow-md)',
        border: '1px solid var(--border-color)'
      }}
    >
      {/* Header with station name and status */}
      <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{currentStation.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{currentStation.address}</p>
            <div className="flex items-center space-x-4 text-sm">
              <span className="flex items-center text-gray-600">
                <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: 'var(--accent-color)' }}></span>
                {currentStation.distance}
              </span>
              <span className="flex items-center text-gray-600">
                ⭐ {currentStation.rating}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div 
              className="px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: getStatusColor(currentStation.isOpen) }}
            >
              {getStatusText(currentStation.isOpen)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Updated {currentStation.lastUpdated}</p>
          </div>
        </div>
      </div>

      {/* Fuel prices section */}
      <div className="p-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <span className="mr-2">⛽</span>
          Fuel Prices
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {currentStation.fuels.map((fuel, index) => (
            <div 
              key={index}
              className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                fuel.available 
                  ? 'border-opacity-20 hover:border-opacity-40' 
                  : 'border-opacity-10 bg-gray-50'
              }`}
              style={{
                borderColor: fuel.color,
                backgroundColor: fuel.available ? `${fuel.color}10` : 'transparent'
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getFuelIcon(fuel.type)}</span>
                  <span className="text-sm font-medium text-gray-700">{fuel.type}</span>
                </div>
                {!fuel.available && (
                  <span className="text-xs text-red-500 font-medium">Out</span>
                )}
              </div>
              {fuel.available ? (
                <div className="price-glow">
                  <span className="text-lg font-bold" style={{ color: fuel.color }}>
                    ${fuel.price}
                  </span>
                  <span className="text-xs text-gray-500 ml-1">/gal</span>
                </div>
              ) : (
                <span className="text-sm text-gray-400">Unavailable</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Services section */}
      <div className="px-4 pb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
          <span className="mr-2">🛠️</span>
          Services Available
        </h4>
        <div className="flex flex-wrap gap-2">
          {currentStation.services.map((service, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* Action button */}
      <div className="px-4 pb-4">
        <button 
          className="w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 hover:shadow-md"
          style={{
            background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
            color: 'white'
          }}
          onClick={(e) => {
            e.stopPropagation()
            onSelect && onSelect(currentStation)
          }}
        >
          View Details & Directions
        </button>
      </div>
    </div>
  )
}

export default StationCard
