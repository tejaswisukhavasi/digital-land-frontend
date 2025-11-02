import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function LandDetails() {
  const { id } = useParams();
  const [land, setLand] = useState(null);

  useEffect(() => {
    const fetchLand = async () => {
      try {
        const res = await axios.get(`${API}/api/lands/${id}`);
        setLand(res.data);
      } catch (err) {
        console.error("❌ Error fetching land:", err);
      }
    };
    fetchLand();
  }, [id]);

  if (!land) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div
      className="land-details"
      style={{
        maxWidth: "850px",
        margin: "2rem auto",
        background: "#fff",
        borderRadius: "12px",
        padding: "2rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          color: "#2e7d32",
        }}
      >
        {land.title}
      </h1>

      {/* ✅ Cloudinary image display */}
      {land.image ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "1.5rem",
          }}
        >
          <img
            src={land.image}
            alt={land.title}
            style={{
              width: "100%",
              maxWidth: "700px",
              height: "auto",
              borderRadius: "12px",
              objectFit: "cover",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          />
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No image available</p>
      )}

      <div style={{ lineHeight: "1.7", color: "#333" }}>
        <p>
          <strong>📍 Location:</strong> {land.location}
        </p>
        <p>
          <strong>📏 Size:</strong> {land.size || land.sizeValue}
        </p>
        <p>
          <strong>💰 Price:</strong> ₹{land.price}
        </p>
        <p>
          <strong>📝 Description:</strong> {land.description}
        </p>
        {land.seller && (
          <p>
            <strong>👤 Seller:</strong> {land.seller.name} ({land.seller.email})
          </p>
        )}
      </div>
    </div>
  );
}

export default LandDetails;
