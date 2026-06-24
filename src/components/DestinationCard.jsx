import { useState } from "react";
import { BRAND } from "../constants/brand";

export default function DestinationCard({ destination }) {
  const [hovered, setHovered] = useState(false);
  const { name, nameEn, tag, tagColor, price, nights, img } = destination;

  const whatsappNumber = "966551810976"; 
  const whatsappMessage = encodeURIComponent(`مرحباً سفَرة، أرغب في الاستفسار عن حجز رحلة إلى: ${name} (${nameEn})`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered
          ? "0 20px 40px rgba(0,0,0,0.15)"
          : "0 4px 16px rgba(0,0,0,0.08)",
        background: BRAND.white,
      }}
    >
      <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
        <img
          src={img}
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: tagColor,
            color: BRAND.white,
            padding: "4px 12px",
            borderRadius: 20,
            fontSize: 12,
            fontFamily: "'Tajawal', sans-serif",
            fontWeight: 700,
          }}
        >
          {tag}
        </div>
      </div>

      <div style={{ padding: "16px 20px", direction: "rtl" }}>
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20,
            color: BRAND.dark,
            margin: "0 0 4px",
          }}
        >
          {name}
        </h3>
        <p
          style={{
            color: BRAND.muted,
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 13,
            margin: "0 0 12px",
          }}
        >
          {nameEn} · {nights}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              color: BRAND.teal,
              fontFamily: "'Tajawal', sans-serif",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            يبدأ من {price}
          </span>
          
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: hovered ? BRAND.teal : "transparent",
              border: `1.5px solid ${BRAND.teal}`,
              color: hovered ? BRAND.white : BRAND.teal,
              padding: "6px 20px",
              borderRadius: 20,
              fontSize: 13,
              fontFamily: "'Tajawal', sans-serif",
              textDecoration: "none",
              textAlign: "center",
              fontWeight: 600,
              transition: "all 0.2s",
            }}
          >
            احجز الآن
          </a>
        </div>
      </div>
    </div>
  );
}