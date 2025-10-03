import React from 'react'

const Footer = () => {
  return (
    <footer className="mt-16" style={{ 
      background: 'linear-gradient(135deg, var(--bg-dark) 0%, #334155 100%)',
      color: 'white'
    }}>
      <div className="w-full max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-full gasoline-bg flex items-center justify-center">
                <span className="text-white font-bold text-sm">⛽</span>
              </div>
              <h3 className="text-2xl font-bold">FuelTrack</h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted companion for finding the best fuel prices and gas stations. 
              Save money on every fill-up with real-time price tracking and smart navigation.
            </p>
            <div className="flex space-x-4">
              <span className="text-gray-400">📱 Mobile App Coming Soon</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Find Stations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Price Alerts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fuel Calculator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Route Planner</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Report Issues</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 FuelTrack. All rights reserved. Made with ❤️ for fuel savings.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer