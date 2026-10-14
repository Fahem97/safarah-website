import React from "react";
import logoImg from "../assets/SAFARAH.png";

export default function Logo({ size = 60 }) {
  return (
    <img
      src={logoImg}
      alt="سَفَرة"
      style={{
        height: size,
        width: "auto",
        display: "block",
        transition: "transform 0.3s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    />
  );
}