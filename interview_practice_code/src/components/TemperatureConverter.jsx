import React, { useState } from "react";

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");

  const fahrenheit = celsius !== "" ? ((parseFloat(celsius) * 9) / 5 + 32).toFixed(2) : "";

  return (
    <>
      <div className="container p-3 mt-5 bg-light text-dark">
        <h3>Temperature Converter</h3>

        <div className="mt-3">
          <label className="form-label">Enter Temperature in Celsius (°C):</label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g. 25"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
          />
        </div>

        <h5 className="mt-3">
          Fahrenheit: {fahrenheit !== "" ? `${fahrenheit} °F` : "--"}
        </h5>
      </div>
    </>
  );
};

export default TemperatureConverter;
