import React, { useState } from "react";
import "./App.css";
import TextAreaInput from "./components/TextAreaInput";
import CounterDisplay from "./components/CounterDisplay";
import useCharacterCounter from "./hooks/useCharacterCounter";

const App = () => {
  const limit = 50;
  const [text, setText] = useState("");

  const { remaining, showWarning } = useCharacterCounter(text, limit);

  return (
    <div className="container">
      <h2>Live Character Counter</h2>

      <TextAreaInput
        text={text}
        setText={setText}
        limit={limit}
      />

      <CounterDisplay
        totalChars={text.length}
        remaining={remaining}
        showWarning={showWarning}
      />
    </div>
  );
};

export default App;
