import React from "react";

function ScrollToSection() {
  const handleScroll = () => {
    const element = document.getElementById("target");
    element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#2196f3",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={handleScroll}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      <div
        style={{
          height: "100vh",
          background: "#f5f5f5",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để trang dài hơn.</p>
      </div>

      <div
        id="target"
        style={{
          height: "100vh",
          background: "#e0e0e0",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h2> Đây là phần mục tiêu!</h2>
        <p>Khi bạn bấm nút, trang sẽ cuộn xuống đây.</p>
      </div>
    </div>
  );
}

export default ScrollToSection;
