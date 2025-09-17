// MissionStatus.js
import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

function MissionStatus() {
  // --- Mission Progress Algorithm ---
  const totalMissionDistance = 20; // in km
  const distanceCovered = 9; // in km
  const progressPercentage = Math.round((distanceCovered / totalMissionDistance) * 100);

  return (
    <section style={{ marginBottom: '20px', background: '#e6fee6', padding: '20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3>Mission Status Overview</h3>
        <p>Active Mission: Emergency Medicine Delivery</p>
        <p>Payload Weight: 4.8kg / 5kg</p>
        <p>Battery: 92% | Signal: Strong</p>
        <p>Return-to-Base on Connection Loss: <strong>Armed</strong></p>
        <p>Location: 18.5204° N, 73.8567° E [Live]</p>
      </div>
      <div style={{ width: '150px', height: '150px', textAlign: 'center' }}>
        <CircularProgressbar
          value={progressPercentage}
          text={`${progressPercentage}%`}
          styles={buildStyles({
            // Colors
            pathColor: `rgba(0, 128, 0, ${progressPercentage / 100})`,
            textColor: '#006400',
            trailColor: '#d6d6d6',
            backgroundColor: '#3e98c7',
          })}
        />
        <p style={{ marginTop: '10px', color: '#006400', fontWeight: 'bold' }}>Mission Progress</p>
      </div>
    </section>
  );
}

export default MissionStatus;

