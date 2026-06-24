import { BRAND } from "../constants/brand";

export default function FeatureCard({ Icon, title, desc }) {
  return (
    <div
      style={{
        padding: "28px 24px",
        borderRadius: 16,
        border: `1px solid rgba(26,175,190,0.2)`,
        background: "rgba(255,255,255,0.03)",
        transition: "border-color 0.3s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = `${BRAND.teal}66`)
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = `rgba(26,175,190,0.2)`)
      }
    >
      <div style={{ marginBottom: 14, color: BRAND.teal }}>
        <Icon size={32} />
      </div>
      <h3
        style={{
          fontFamily: "'Tajawal', sans-serif",
          color: BRAND.white,
          fontSize: 17,
          fontWeight: 700,
          margin: "0 0 8px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          color: "rgba(255,255,255,0.55)",
          fontFamily: "'Tajawal', sans-serif",
          fontSize: 14,
          lineHeight: 1.7,
          margin: 0,
        }}
      >
        {desc}
      </p>
    </div>
  );
}