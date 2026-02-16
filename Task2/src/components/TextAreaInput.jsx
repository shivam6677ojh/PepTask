import React from "react";

const TextAreaInput = ({ text, setText, limit }) => {
  const handleChange = (e) => {
    if (e.target.value.length <= limit) {
      setText(e.target.value);
    }
  };

  return (
    <textarea
      value={text}
      onChange={handleChange}
      placeholder="Type your message..."
    />
  );
};

export default TextAreaInput;
