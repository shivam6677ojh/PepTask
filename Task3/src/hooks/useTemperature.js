import { useState, useEffect } from "react";

const useTemperature = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  useEffect(() => {
    if (celsius === "") {
      setFahrenheit("");
    } else {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      setFahrenheit(f.toFixed(2));
    }
  }, [celsius]);

  useEffect(() => {
    if (fahrenheit === "") {
      setCelsius("");
    } else {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      setCelsius(c.toFixed(2));
    }
  }, [fahrenheit]);

  return {
    celsius,
    fahrenheit,
    setCelsius,
    setFahrenheit,
  };
};

export default useTemperature;
