import React, { useState, useEffect } from 'react'
import SOSButton from './components/SOSButton'
import FakeCall from './components/FakeCall'
import Contacts from './components/Contacts'
import Settings from './components/Settings'

function App() {
  const [location, setLocation] = useState("Fetching location...")

  useEffect(() => {
    setLocation("📍 Rajeev Academy for Technology and Management")
  }, [])

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", textAlign: "center" }}>
      <h1>🛡️ Guardian Link</h1>
      <p>{location}</p>
      <SOSButton />
      <FakeCall />
      <Contacts />
      <Settings />
    </div>
  )
}

export default App
