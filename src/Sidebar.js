// In src/Sidebar.js
import React from 'react';

function Sidebar() {
  const sidebarStyle = {
    width: '240px',
    backgroundColor: '#2e7d32', // A nice green color
    color: 'white',
    padding: '20px',
    height: '100vh',
  };

  const navItemStyle = {
    padding: '10px 0',
    cursor: 'pointer',
    listStyle: 'none',
    fontSize: '16px',
  };

  return (
    <div style={sidebarStyle}>
      <h2 style={{ borderBottom: '1px solid #66bb6a', paddingBottom: '10px' }}>HackSmiths</h2>
      <ul style={{ padding: 0 }}>
        <li style={navItemStyle}>Drone Monitoring</li>
        <li style={navItemStyle}>Health & Status</li>
        <li style={navItemStyle}>AI Detection Data</li>
        <li style={navItemStyle}>Mission Logs</li>
        <li style={navItemStyle}>Payload Details</li>
      </ul>
    </div>
  );
}

export default Sidebar;
