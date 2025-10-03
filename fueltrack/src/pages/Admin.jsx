import React, { useState } from 'react'

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  // Mock admin data
  const stats = {
    totalStations: 156,
    activeStations: 142,
    priceUpdates: 2847,
    userReports: 23
  }

  const recentUpdates = [
    { station: "Shell Main St", fuel: "Gasoline", oldPrice: 3.48, newPrice: 3.45, time: "2 min ago" },
    { station: "BP Oak Ave", fuel: "Premium", oldPrice: 3.88, newPrice: 3.85, time: "5 min ago" },
    { station: "Exxon Pine St", fuel: "Diesel", oldPrice: 3.28, newPrice: 3.25, time: "8 min ago" }
  ]

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Stations</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalStations}</p>
            </div>
            <div className="w-12 h-12 rounded-lg gasoline-bg flex items-center justify-center">
              <span className="text-white text-xl">⛽</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Stations</p>
              <p className="text-3xl font-bold text-green-600">{stats.activeStations}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center">
              <span className="text-white text-xl">✅</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Price Updates</p>
              <p className="text-3xl font-bold text-blue-600">{stats.priceUpdates}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
              <span className="text-white text-xl">📊</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">User Reports</p>
              <p className="text-3xl font-bold text-orange-600">{stats.userReports}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center">
              <span className="text-white text-xl">📝</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Updates */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Price Updates</h3>
        <div className="space-y-4">
          {recentUpdates.map((update, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-bold">⛽</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">{update.station}</p>
                  <p className="text-sm text-gray-600">{update.fuel}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">${update.oldPrice}</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-bold text-green-600">${update.newPrice}</span>
                </div>
                <p className="text-xs text-gray-500">{update.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderStations = () => (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-800">Station Management</h3>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          + Add Station
        </button>
      </div>
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-gray-400 text-2xl">🏪</span>
        </div>
        <p className="text-gray-600">Station management features coming soon...</p>
      </div>
    </div>
  )

  const renderReports = () => (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Reports & Analytics</h3>
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <span className="text-gray-400 text-2xl">📈</span>
        </div>
        <p className="text-gray-600">Analytics dashboard coming soon...</p>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage your fuel tracking system</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'stations', label: 'Stations', icon: '⛽' },
            { id: 'reports', label: 'Reports', icon: '📈' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'stations' && renderStations()}
          {activeTab === 'reports' && renderReports()}
        </div>
      </div>
    </div>
  )
}

export default Admin
