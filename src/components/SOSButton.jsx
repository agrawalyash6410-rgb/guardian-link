import React from 'react'

function SOSButton() {
  const sendSOS = () => {
    alert("🚨 SOS Alert Sent with Location!")
  }

  return (
    <button onClick={sendSOS} style={{ background: "red", color: "white", padding: "15px", margin: "10px", fontSize: "18px", borderRadius: "8px" }}>
      🚨 SOS
    </button>
  )
}

export default SOSButton
