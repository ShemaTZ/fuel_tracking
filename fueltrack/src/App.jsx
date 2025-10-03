import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(135deg, var(--bg-secondary) 0%, #e0f2fe 100%)',
      }}
    >
      <Navbar />

      {/* Main section flex grows to take available space */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 pt-24">
        <div className="w-full max-w-7xl mx-auto">
          <Home />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
