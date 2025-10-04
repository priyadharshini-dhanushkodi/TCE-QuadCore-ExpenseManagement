import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    country: "",
  });

  const [countries, setCountries] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://restcountries.com/v3.1/all?fields=name")
      .then(res => {
        const sorted = res.data.map(c => c.name.common).sort();
        setCountries(sorted);
      })
      .catch(err => console.error("Error fetching countries", err));
  }, []);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validateName = (name) => /^[a-zA-Z\s]+$/.test(name);
  const validatePassword = (pass) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(pass);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!validateName(formData.name)) {
      alert("Name must not contain special characters or numbers.");
      return;
    }
    if (!validateEmail(formData.email)) {
      alert("Invalid email format.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    if (!validatePassword(formData.password)) {
      alert("Password must be 8+ chars, include uppercase, lowercase, number & special char.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/signup", {
        adminName: formData.name,
        email: formData.email,
        password: formData.password,
        country: formData.country,
        companyName: "Default Company"   // or dynamic if needed
      });
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Signup failed: " + err.response?.data?.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <form onSubmit={handleSignup} className="bg-sky-100 p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-sky-600 mb-4">Sign Up</h2>

        <input type="text" name="name" placeholder="Name" value={formData.name}
          onChange={handleChange} className="w-full p-2 mb-3 border rounded" />

        <input type="email" name="email" placeholder="Email" value={formData.email}
          onChange={handleChange} className="w-full p-2 mb-3 border rounded" />

        <input type="password" name="password" placeholder="Password"
          value={formData.password} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded" />

        <input type="password" name="confirmPassword" placeholder="Confirm Password"
          value={formData.confirmPassword} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded" />

        <select name="country" value={formData.country} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded">
          <option value="">Select Country</option>
          {countries.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>

        <button type="submit" className="w-full bg-sky-600 text-white py-2 rounded hover:bg-sky-700">
          Sign Up
        </button>

        <p className="mt-3 text-center text-sm">
          Already have an account? <Link to="/login" className="text-sky-600">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;