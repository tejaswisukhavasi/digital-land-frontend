import React, { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Sending data to backend:", form);

    try {
      const res = await axios.post(`${API}/api/auth/register`, form, {
        headers: { "Content-Type": "application/json" },
      });

      localStorage.setItem("token", res.data.token);
      alert("Registration successful!");
      window.location.href = "/";
    } catch (err) {
      if (err.response) {
        alert(err.response.data.message || "Registration failed");
      } else if (err.request) {
        alert("Cannot reach backend. Make sure your server is running.");
      } else {
        alert("An error occurred: " + err.message);
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Create Account</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #007bff 0%, #00ffd0 100%)",
    fontFamily: "Poppins, sans-serif",
  },
  container: {
    backgroundColor: "#000", // black box
    padding: "40px 30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
    animation: "fadeIn 0.6s ease-in-out",
  },
  title: {
    color: "#fff", // white title
    marginBottom: "25px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    border: "2px solid #00ffd0",
    borderRadius: "8px",
    outline: "none",
    backgroundColor: "#111", // dark input background
    color: "#fff", // white text
    transition: "0.3s",
  },
  button: {
    backgroundColor: "#00ffd0",
    color: "#000", // black text on teal button
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s ease",
  },
};

export default Signup;
