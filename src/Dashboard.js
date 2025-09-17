// src/Dashboard.js
import React from 'react';
import MissionStatus from './MissionStatus';
import PackageDelivery from './PackageDelivery';
import HumanDetection from './HumanDetection';
import VoiceComm from './VoiceComm';
import TelemetryStatus from './TelemetryStatus';
import EcoPackageLog from './EcoPackageLog';
import DroneVisuals from './DroneVisuals';
import BatteryStatus from './BatteryStatus'; // 1. Import the new component

function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', minHeight: '100vh', background: '#f5fff5' }}>
      <div style={{ minWidth: '250px', background: '#d2ffd2', padding: '20px' }}>
        <h2>Drone Control Panel</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '10px' }}>Mission Status</li>
          <li style={{ marginBottom: '10px' }}>Package Delivery</li>
          <li style={{ marginBottom: '10px' }}>Human Detection</li>
          <li style={{ marginBottom: '10px' }}>Voice Comm</li>
          <li style={{ marginBottom: '10px' }}>Telemetry</li>
          <li style={{ marginBottom: '10px' }}>Eco-Packages</li>
        </ul>
      </div>
      <div style={{ flex: 1, padding: '20px', display: 'flex', gap: '20px' }}>
        <div style={{ flex: 2 }}>
          <MissionStatus />
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1 }}><PackageDelivery /></div>
            <div style={{ flex: 1 }}><HumanDetection /></div>
          </div>
           <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            <div style={{ flex: 1 }}><VoiceComm /></div>
            <div style={{ flex: 1 }}><TelemetryStatus /></div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <DroneVisuals />
          <BatteryStatus /> {/* 2. Add the new component here */}
          <EcoPackageLog />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
