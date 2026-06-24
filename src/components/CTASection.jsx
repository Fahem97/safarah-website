import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../constants/brand";

export default function CTASection() {
  return (
    <section
      style={{
        background: BRAND.teal,
        padding: "72px 2rem",
        position: "relative",
        overflow: "hidden",
        direction: "rtl",
      }}
    >
      
      <div
        style={{
          position: "absolute",
          top: -60,
          left: -60,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -40,
          right: 80,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: `${BRAND.gold}33`,
        }}
      />

      <div
        style={{
          maxWidth: 700,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
        }}
      >
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: BRAND.white,
            fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            margin: "0 0 16px",
          }}
        >
          جاهز لرحلتك القادمة؟
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 16,
            lineHeight: 1.8,
            marginBottom: 36,
          }}
        >
          تواصل معنا الآن عبر واتساب وسنصمم لك رحلة الأحلام في أقل من 24 ساعة
        </p>
        <a
          href="https://wa.me/966551810976"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: BRAND.white,
            color: BRAND.teal,
            padding: "14px 40px",
            borderRadius: 32,
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 16,
            fontWeight: 700,
            textDecoration: "none",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = BRAND.gold;
            e.currentTarget.style.color = BRAND.white;
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = BRAND.white;
            e.currentTarget.style.color = BRAND.teal;
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <FaWhatsapp size={20} />
          تواصل عبر واتساب
        </a>
      </div>
    </section>
  );
}