import React from "react";

const MessageInput = ({
  inputRef,
  message,
  setMessage,
  handleSubmit,
  handleFocus,
}) => {
  return (
    <div>
      <input
        type="text"
        ref={inputRef}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onFocus={handleFocus}
        placeholder="Type message..."
      />

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
    </div>
  );
};

export default MessageInput;
