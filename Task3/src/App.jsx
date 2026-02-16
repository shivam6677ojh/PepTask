import React from "react";
import "./App.css";
import TemperatureInput from "./components/TemperatureInput";
import useTemperature from "./hooks/useTemperature";

const App = () => {
  const {
    celsius,
    fahrenheit,
    setCelsius,
    setFahrenheit,
  } = useTemperature();

  return (
    <div className="container">
      <h2>Temperature Converter</h2>

      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={setCelsius}
      />

      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={setFahrenheit}
      />
    </div>
  );
};

export default App;
