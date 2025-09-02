import { useState, useEffect } from "react";

function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  
  const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/;

  const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;


  useEffect(() => {
    if (!name.trim()) {
      setNameError("Trường này là bắt buộc");
    } else if (!nameRegex.test(name)) {
      setNameError("Họ tên chỉ được chứa chữ cái và khoảng trắng");
    } else {
      setNameError("");
    }
  }, [name]);


  useEffect(() => {
    if (!email.trim()) {
      setEmailError("Trường này là bắt buộc");
    } else if (!emailRegex.test(email)) {
      setEmailError("Email không hợp lệ");
    } else {
      setEmailError("");
    }
  }, [email]);

  const isFormValid = !nameError && !emailError && name && email;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert("Gửi thành công!");
      setName("");
      setEmail("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Đăng ký thông tin</h2>

      <div>
        <label>Họ tên</label>
        <input
          type="text"
          placeholder="Nhập họ tên..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {nameError && <p style={{ color: "red" }}>{nameError}</p>}
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p style={{ color: "red" }}>{emailError}</p>}
      </div>

      <button type="submit" disabled={!isFormValid}>
        Gửi
      </button>
    </form>
  );
}

export default RegisterForm;
