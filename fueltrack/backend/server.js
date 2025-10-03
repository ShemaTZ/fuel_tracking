const express = require('express')
const cors = require('cors')
const stationRoutes = require('./routes/stationRoutes')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/stations', stationRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'FuelTrack API is running!' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})