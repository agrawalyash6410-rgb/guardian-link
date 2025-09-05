import React from 'react'

function FakeCall() {
  const startFakeCall = () => {
    alert("📞 Incoming Fake Call...")
  }

  return (
    <button onClick={startFakeCall} style={{ background: "blue", color: "white", padding: "15px", margin: "10px", fontSize: "18px", borderRadius: "8px" }}>
      📞 Fake Call
    </button>
  )
}

export default FakeCall
