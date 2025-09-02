import React, { useState, useRef } from "react";

function RenderCounter() {
  // 1) State điều khiển input (controlled input)
  const [value, setValue] = useState("");

  // 2) Ref để đếm số lần render (không gây re-render khi thay đổi)
  const renderCount = useRef(0);

  // 3) Mỗi lần component được gọi (render hoặc re-render), tăng bộ đếm
  renderCount.current += 1;

  return (
    <div style={{ padding: 20, border: "1px solid #ddd", width: 360 }}>
      <h2>Component Render Counter</h2>

      <label style={{ display: "block", marginBottom: 8 }}>
        Input:{" "}
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)} // đổi state ⇒ re-render
          style={{ padding: 6, width: "100%" }}
        />
      </label>

      <p>Component đã render: <b>{renderCount.current}</b> lần</p>
    </div>
  );
}

export default RenderCounter;
