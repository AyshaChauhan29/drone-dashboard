// src/DroneVisuals.js
import React, { useState, useRef } from 'react';

function DroneVisuals() {
  const [style, setStyle] = useState({});
  const droneRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!droneRef.current) return;
    const { offsetWidth: width, offsetHeight: height } = droneRef.current;
    const rect = droneRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xTilt = (y / height - 0.5) * 20;
    const yTilt = (x / width - 0.5) * -20;

    setStyle({
      transform: `perspective(1000px) rotateX(${xTilt}deg) rotateY(${yTilt}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease-in-out',
    });
  };

  // Simulated real-time flight data
  const flightData = {
    roll: 2.5,
    pitch: -1.8,
    yaw: 12.1,
    altitude: 95,
  };

  return (
    <section 
      ref={droneRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        marginBottom: '20px', 
        background: '#e9ecef', 
        padding: '20px', 
        borderRadius: '12px', 
        textAlign: 'center',
        border: '1px solid #dee2e6',
        boxShadow: '0 4px 8px rgba(0,0,0,0.05)'
      }}
    >
      <h3 style={{ color: '#343a40', marginBottom: '15px' }}>Drone Status & Visuals</h3>
      <img 
        // FINAL WORKING URL: Hosted on Imgur to prevent blocking.
        src="drone.png" 
        alt="Rescue Drone" 
        style={{ 
          width: '250px', 
          height: 'auto',
          filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.2))',
          ...style 
        }} 
      />
      <div style={{ marginTop: '25px', display: 'flex', justifyContent: 'space-around', color: '#495057', fontSize: '0.9rem' }}>
        <div><strong>Roll:</strong> {flightData.roll}°</div>
        <div><strong>Pitch:</strong> {flightData.pitch}°</div>
        <div><strong>Yaw:</strong> {flightData.yaw}°</div>
        <div><strong>Altitude:</strong> {flightData.altitude}m</div>
      </div>
    </section>
  );
}

export default DroneVisuals;
