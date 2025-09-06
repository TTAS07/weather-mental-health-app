import React from "react";
import { CloudSun } from "phosphor-react";

function LoadingScreen() {
  return (
    <div className="loading-screen">
      {/* Display a loading animation */}
      <div className="loading-animation">
        <CloudSun size={64} weight="fill" className="loading-icon" />
      </div>
      {/* Inform the user that data is being loaded */}
      <p>Loading your weather and calendar data...</p>
    </div>
  );
}

export default LoadingScreen;
