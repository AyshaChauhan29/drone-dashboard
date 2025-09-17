// In src/Header.js
import React from 'react';

function Header() {
  // CSS is written as a JavaScript object for inline styling
  const headerStyle = {
    backgroundColor: '#ffffff',
    padding: '15px 30px',
    borderBottom: '1px solid #e0e0e0',
    color: '#1b5e20',
  };

  return (
    <header style={headerStyle}>
      <h1>Disaster Response Drone Dashboard</h1>
    </header>
  );
}

export default Header;
