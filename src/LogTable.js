// In src/LogTable.js
import React from 'react';

function LogTable() {
  // Dummy log data
  const logs = [
    { time: "10:45:10", type: "Mission", detail: "Takeoff successful. En route to Waypoint 1." },
    { time: "10:47:25", type: "AI Detection", detail: "Human detected at coordinates [19.0, 72.8]." },
    { time: "10:50:02", type: "Payload", detail: "Medicine package deployed successfully." },
    { time: "10:52:15", type: "Status", detail: "Returning to base." },
    { time: "10:55:40", type: "Failure", detail: "GPS signal momentarily weak. Switched to fallback.", isError: true },
  ];

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
  };

  const thStyle = {
    backgroundColor: '#a5d6a7',
    padding: '12px 15px',
    textAlign: 'left',
    borderBottom: '1px solid #ddd',
  };

  const tdStyle = {
    padding: '12px 15px',
    borderBottom: '1px solid #eee',
  };

  return (
    <div>
      <h2>Event Logs</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Timestamp</th>
            <th style={thStyle}>Log Type</th>
            <th style={thStyle}>Details</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
              <td style={tdStyle}>{log.time}</td>
              <td style={tdStyle}>{log.type}</td>
              <td style={{...tdStyle, color: log.isError ? 'red' : 'inherit'}}>{log.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LogTable;
