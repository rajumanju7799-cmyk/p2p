import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import "../css/Login.css";

function AdminLogin() {

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!form.username || !form.password) {
      setError("All fields are required");
      return;
    }

    axios.post("http://localhost:5000/admin-login", form)
      .then(res => {
        if (res.data.success) {
          localStorage.setItem("admin", JSON.stringify(res.data.user));
          navigate("/admin");
        } else {
          setError("Invalid username or password");
        }
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="login-wrapper">

      {/* LEFT SIDE */}
     <div className="login-left">
  <div className="login-left-content">
    <img src="/logo.png" alt="logo" />
    {/* <h2>Welcome Back</h2>
    <p>Manage your dashboard easily and securely</p> */}
  </div>
</div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <form className="login-form" onSubmit={handleLogin}>

          <h3>Admin Login</h3>

          {error && <p className="error">{error}</p>}

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit">Login</button>

        </form>
      </div>

    </div>
  );
}

export default AdminLogin;