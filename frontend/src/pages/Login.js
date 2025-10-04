import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.includes("@") || !email.includes(".")) {
      alert("Invalid email.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/login", { email, password });
      const { role } = res.data;
      
      if (role === "admin") navigate("/admin-dashboard");
      else if (role === "manager") navigate("/manager-dashboard");
      else navigate("/employee-dashboard");

    } catch (err) {
      alert("Login failed: " + err.response?.data?.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <form onSubmit={handleLogin} className="bg-sky-100 p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-sky-600 mb-4">Login</h2>

        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 border rounded" />

        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-3 border rounded" />

        <button type="submit" className="w-full bg-sky-600 text-white py-2 rounded hover:bg-sky-700">
          Login
        </button>

        <p className="mt-3 text-center text-sm">
          Forgot Password? <Link to="/forgot-password" className="text-sky-600">Click here</Link>
        </p>
        <p className="mt-1 text-center text-sm">
          Don’t have an account? <Link to="/" className="text-sky-600">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;