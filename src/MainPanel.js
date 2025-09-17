import React from 'react';
import StatusCard from './StatusCard';
import LogTable from './LogTable';
import MissionStatus from './MissionStatus'; // Add this import

function MainPanel() {
  const panelStyle = {
    padding: '30px',
    backgroundColor: '#f1f8e9',
    height: 'calc(100vh - 71px)',
    overflowY: 'auto',
  };

  return (
    <main style={panelStyle}>
      <MissionStatus /> {/* Add this component */}
      <StatusCard />
      <LogTable />
    </main>
  );
}

export default MainPanel;
