import { useState, useEffect } from "react";

function KeyTracker() {

  const [keyPressed, setKeyPressed] = useState("");

  useEffect(() => {

    const handleKeyDown = (event) => {
      setKeyPressed(event.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); 

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Phím bạn vừa nhấn:</h2>
      <h1>[ {keyPressed} ]</h1>
    </div>
  );
}

export default KeyTracker;
