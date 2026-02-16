import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import MessageInput from "./components/MessageInput";

const App = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const historyRef = useRef([]); // stores history without re-render

  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleSubmit = () => {
    if (message.trim() === "") return;

    setMessages((prev) => [...prev, message]);
    historyRef.current.push(message); // store in ref
    setMessage("");
  };

  useEffect(() => {
    console.log("Messages updated");
  }, [messages]);

  return (
    <div className="container">
      <h2>Focus Tracker & Message History</h2>

      <MessageInput
        inputRef={inputRef}
        message={message}
        setMessage={setMessage}
        handleSubmit={handleSubmit}
        handleFocus={handleFocus}
      />

      <p>Focus count: {focusCount}</p>

      <h4>Messages:</h4>
      {messages.map((msg, index) => (
        <p key={index}>- {msg}</p>
      ))}

      <h4>History in Ref (no re-render):</h4>
      <p>{historyRef.current.join(", ")}</p>
    </div>
  );
};

export default App;
