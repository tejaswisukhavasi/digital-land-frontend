import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function RentDetails() {
  const { id } = useParams();
  const [rent, setRent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRent = async () => {
      try {
        const res = await axios.get(`${API}/api/rents/${id}`);
        setRent(res.data);
      } catch (err) {
        console.error("❌ Error fetching rent details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRent();
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading details...</p>;
  if (!rent) return <p style={{ textAlign: "center" }}>Rent not found.</p>;

  return (
    <div
      className="rent-details"
      style={{
        maxWidth: "800px",
        margin: "2rem auto",
        background: "#fff",
        borderRadius: "12px",
        padding: "2rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        {rent.title}
      </h1>

      {/* ✅ Display Cloudinary image directly */}
      {rent.image ? (
        <img
          src={rent.image}
          alt={rent.title}
          style={{
            width: "100%",
            height: "400px",
            objectFit: "cover",
            borderRadius: "10px",
            marginBottom: "1.5rem",
          }}
        />
      ) : (
        <p style={{ textAlign: "center" }}>No image available</p>
      )}

      <p><strong>📍 Location:</strong> {rent.location}</p>
      <p><strong>🏠 Rent Type:</strong> {rent.rentType}</p>
      <p><strong>📏 Size:</strong> {rent.size}</p>
      <p><strong>💰 Price:</strong> ₹{rent.price} / {rent.duration}</p>
      <p><strong>📝 Description:</strong> {rent.description}</p>
      <p><strong>📧 Contact:</strong> {rent.email}</p>
    </div>
  );
}

export default RentDetails;
