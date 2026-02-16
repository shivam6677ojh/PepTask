import { useState, useEffect } from "react";

const useCharacterCounter = (text, limit) => {
  const [remaining, setRemaining] = useState(limit);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const charsLeft = limit - text.length;
    setRemaining(charsLeft);

    if (charsLeft <= 10) {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
  }, [text, limit]);

  return { remaining, showWarning };
};

export default useCharacterCounter;
