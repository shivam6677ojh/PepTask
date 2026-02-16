import React from "react";

const CounterDisplay = ({ totalChars, remaining, showWarning }) => {
  return (
    <div className="counter-info">
      <p>Characters: {totalChars}</p>
      <p>Remaining: {remaining}</p>

      {showWarning && remaining >= 0 && (
        <p className="warning">
          ⚠ Only {remaining} characters left!
        </p>
      )}
    </div>
  );
};

export default CounterDisplay;
