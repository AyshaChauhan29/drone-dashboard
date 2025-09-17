// src/BatteryStatus.js
import React from 'react';

function BatteryStatus() {
  // --- Simulated Battery Data ---
  const batteryData = {
    percentage: 84, // Current battery percentage
    estimatedFlightTime: 22, // in minutes
    status: 'Healthy', // e.g., Healthy, Needs Calibration, Degraded
    voltage: 22.2, // in Volts
    consumption: 15.1, // in Amperes
  };

  const getBatteryColor = (percentage) => {
    if (percentage > 50) return '#28a745'; // Green
    if (percentage > 20) return '#ffc107'; // Orange
    return '#dc3545'; // Red
  };

  const batteryColor = getBatteryColor(batteryData.percentage);

  const batteryContainerStyle = {
    marginBottom: '20px',
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #dee2e6',
    boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
  };

  const batteryOuterStyle = {
    width: '100px',
    height: '40px',
    border: '2px solid #333',
    borderRadius: '8px',
    padding: '2px',
    margin: '0 auto 15px auto',
    position: 'relative',
  };

  const batteryInnerStyle = {
    width: `${batteryData.percentage}%`,
    height: '100%',
    backgroundColor: batteryColor,
    borderRadius: '4px',
    transition: 'width 0.5s ease',
  };

  const batteryTerminalStyle = {
    position: 'absolute',
    top: '10px',
    right: '-8px',
    width: '5px',
    height: '20px',
    backgroundColor: '#333',
    borderRadius: '0 2px 2px 0',
  };

  return (
    <section style={batteryContainerStyle}>
      <h3 style={{ color: '#343a40', textAlign: 'center', marginBottom: '15px' }}>Battery Monitor</h3>
      
      <div style={batteryOuterStyle}>
        <div style={batteryInnerStyle}></div>
        <div style={batteryTerminalStyle}></div>
      </div>
      
      <div style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: batteryColor, marginBottom: '15px' }}>
        {batteryData.percentage}%
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.9rem', color: '#495057' }}>
        <div>
          <strong>Time Left:</strong> {batteryData.estimatedFlightTime} min
        </div>
        <div>
          <strong>Health:</strong> {batteryData.status}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.9rem', color: '#495057', marginTop: '10px' }}>
        <div>
          <strong>Voltage:</strong> {batteryData.voltage}V
        </div>
        <div>
          <strong>Usage:</strong> {batteryData.consumption}A
        </div>
      </div>
    </section>
  );
}

export default BatteryStatus;
