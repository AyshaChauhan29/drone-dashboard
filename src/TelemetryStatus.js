// TelemetryStatus.js
import React from "react";
function TelemetryStatus() {
  return (
    <section style={{ marginBottom: "20px", background: "#e2ffe2", padding: "10px", borderRadius: "8px" }}>
      <h3>Telemetry Device Status</h3>
      <p>Connection: Stable</p>
      <p>Return Protocol: Active (on loss)</p>
    </section>
  );
}
export default TelemetryStatus;
