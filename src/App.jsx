import { useState } from "react";
import "./App.css";

function App() {
  const [onBulb, setOnBulb] = useState(false);

  const toggleBulb = () => {
    setOnBulb(!onBulb);
  };

  return (
    <div className="app">
      <h1>Electric Bulb</h1>
{onBulb && <div className="bulb-glow-bg"></div>} 
      <img
        src={
          onBulb
            ? "/images/on.png"
            : "/images/off.png"
        }
        alt="Bulb"
        className="bulb"
      />

      <button
        onClick={toggleBulb}
        className={`switch-button ${onBulb ? "on" : "off"}`}
      >
        {onBulb ? "OFF" : "ON"}
      </button>
      {onBulb && <div className="glow-css"></div>}
    </div>
  );
}

export default App;
