import React, { useState } from 'react'
import StationCard from '../components/StationCard'

const Home = () => {
  const [selectedFuel, setSelectedFuel] = useState('all')
  const [sortBy, setSortBy] = useState('distance')

  // Mock data for nearby stations
  const nearbyStations = [
    {
      id: 1,
      name: "Shell Gas Station",
      address: "123 Main Street, Downtown",
      distance: "0.5 miles",
      rating: 4.5,
      isOpen: true,
      fuels: [
        { type: "Gasoline", price: 3.45, available: true },
        { type: "Premium", price: 3.85, available: true },
        { type: "Diesel", price: 3.25, available: true }
      ],
      services: ["ATM", "Car Wash", "Convenience Store"],
      lastUpdated: "2 minutes ago"
    },
    {
      id: 2,
      name: "BP Express",
      address: "456 Oak Avenue, Midtown",
      distance: "1.2 miles",
      rating: 4.2,
      isOpen: true,
      fuels: [
        { type: "Gasoline", price: 3.42, available: true },
        { type: "Premium", price: 3.82, available: true },
        { type: "Diesel", price: 3.28, available: true }
      ],
      services: ["ATM", "Air Pump"],
      lastUpdated: "5 minutes ago"
    },
    {
      id: 3,
      name: "Exxon Mobil",
      address: "789 Pine Street, Uptown",
      distance: "2.1 miles",
      rating: 4.7,
      isOpen: true,
      fuels: [
        { type: "Gasoline", price: 3.48, available: true },
        { type: "Premium", price: 3.88, available: true },
        { type: "Diesel", price: 3.22, available: true },
        { type: "Ethanol", price: 3.15, available: true }
      ],
      services: ["ATM", "Car Wash", "Convenience Store", "Air Pump", "Restaurant"],
      lastUpdated: "1 minute ago"
    }
  ]

  const handleStationSelect = (station) => {
    console.log('Selected station:', station)
    // Navigate to station details or open modal
  }

  return (
    <div className="space-y-8 w-full">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="mb-6">
          <div className="w-20 h-20 rounded-full gasoline-bg flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-3xl">⛽</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>
          Find the Best
          <span className="block" style={{ color: 'var(--primary-color)' }}>Fuel Prices</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 text-center">
          Discover nearby gas stations with real-time prices, availability, and services. 
          Save money on every fill-up with our comprehensive fuel tracking system.
        </p>
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto w-full">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--primary-color)' }}>24/7</div>
            <div className="text-gray-600">Real-time Updates</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--accent-color)' }}>500+</div>
            <div className="text-gray-600">Stations Tracked</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center">
            <div className="text-3xl font-bold mb-2" style={{ color: 'var(--secondary-color)' }}>$0.15</div>
            <div className="text-gray-600">Average Savings</div>
          </div>
        </div>
      </div>

        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 w-full">
        <h2 className="text-3xl font-extrabold mb-8 text-center" style={{ color: 'var(--text-primary)' }}>
          Nearby Gas Stations
        </h2>
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Fuel Type:</label>
            <select 
              value={selectedFuel} 
              onChange={(e) => setSelectedFuel(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="gasoline">Gasoline</option>
              <option value="premium">Premium</option>
              <option value="diesel">Diesel</option>
              <option value="ethanol">Ethanol</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="distance">Distance</option>
              <option value="price">Price (Low to High)</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          <button 
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200"
            onClick={() => {
              // Refresh location or re-fetch data
              console.log('Refreshing location...')
            }}
          >
            🔄 Refresh Location
          </button>
        </div>
        {/* Stations Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {nearbyStations.map((station) => (
            <StationCard 
              key={station.id} 
              station={station} 
              onSelect={handleStationSelect}
            />
          ))}
        </div>
      </div>
        
      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-lg gasoline-bg flex items-center justify-center mb-4 shadow">
            <span className="text-white text-2xl">⛽</span>
          </div>
          <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Real-Time Price Tracking
          </h3>
          <p className="text-gray-600 mb-4">
            Get instant updates on fuel prices from stations near you. Never overpay for gas again.
          </p>
          <div className="flex items-center text-sm text-blue-600 font-medium justify-center">
            <span className="mr-2">📱</span>
            Live Updates Every Minute
          </div>
        </div>
        
        <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 shadow" style={{ background: 'linear-gradient(135deg, var(--accent-color), #34d399)' }}>
            <span className="text-white text-2xl flex items-center justify-center h-full">🗺️</span>
          </div>
          <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Smart Navigation
          </h3>
          <p className="text-gray-600 mb-4">
            Find the closest stations with the best prices and get turn-by-turn directions.
          </p>
          <div className="flex items-center text-sm text-green-600 font-medium justify-center">
            <span className="mr-2">🚗</span>
            Optimized Routes
          </div>
        </div>
        
        <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 shadow" style={{ background: 'linear-gradient(135deg, var(--secondary-color), #fbbf24)' }}>
            <span className="text-white text-2xl flex items-center justify-center h-full">💡</span>
          </div>
          <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Fuel Savings Insights
          </h3>
          <p className="text-gray-600 mb-4">
            Track your fuel expenses and discover patterns to save money on every trip.
          </p>
          <div className="flex items-center text-sm text-yellow-600 font-medium justify-center">
            <span className="mr-2">📊</span>
            Smart Analytics
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home