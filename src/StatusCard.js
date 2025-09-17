// In src/StatusCard.js
import React from 'react';

function StatusCard() {
  // Dummy data for the prototype
  const droneStatus = {
    battery: "85%",
    motor: "OK",
    payload: "Carrying Medicines",
    signal: "Strong",
    gps: "Locked (12 Satellites)"
  };

  const containerStyle = {
    display: 'flex',
    gap: '20px',
    marginBottom: '30px',
  };

  const cardStyle = {
    flex: 1,
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3>Battery</h3>
        <p style={{ fontSize: '24px', color: '#2e7d32', margin: 0 }}>{droneStatus.battery}</p>
      </div>
      <div style={cardStyle}>
        <h3>Motor Status</h3>
        <p style={{ fontSize: '24px', color: '#2e7d32', margin: 0 }}>{droneStatus.motor}</p>
      </div>
      <div style={cardStyle}>
        <h3>Payload</h3>
        <p style={{ fontSize: '24px', color: '#2e7d32', margin: 0 }}>{droneStatus.payload}</p>
      </div>
      <div style={cardStyle}>
        <h3>GPS</h3>
        <p style={{ fontSize: '24px', color: '#2e7d32', margin: 0 }}>{droneStatus.gps}</p>
      </div>
    </div>
  );
}

export default StatusCard;
