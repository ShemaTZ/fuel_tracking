import React from 'react'

const Navbar = () => {
  return (
    <nav 
      className="shadow-lg fixed top-0 left-0 w-full z-50"
      style={{ 
        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
        backdropFilter: 'blur(8px)'
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-full gasoline-bg flex items-center justify-center shadow-md">
            <span className="text-white font-bold">⛽</span>
          </div>
          <h1 className="text-2xl font-bold text-white fuel-animation">FuelTrack</h1>
        </div>

        {/* Links */}
        <div className="flex space-x-6">
          {['Home','Stations','Admin'].map((link) => (
            <a 
              key={link}
              href="#"
              className="text-white hover:text-blue-200 px-3 py-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
