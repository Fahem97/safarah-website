import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import { BRAND } from "../constants/brand";
import mciLogo from "../assets/Mci.png";
import sbcLogo from "../assets/sbc.png";
import { useState, useEffect } from "react";

const LICENSE_NUMBER = "0000000000"; // عدّل رقم الترخيص هنا

const FOOTER_LINKS = {
  destinations: [
    { label: "الوجهات السياحية", path: "/destinations" }
  ],
  about: [
    { label: "من نحن", path: "/about" }
  ],
};

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4
        style={{
          color: BRAND.white,
          fontFamily: "'Tajawal', sans-serif",
          fontSize: 15,
          fontWeight: 700,
          margin: "0 0 16px",
        }}
      >
        {title}
      </h4>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.path}
          style={{
            display: "block",
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 14,
            marginBottom: 8,
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.color = BRAND.gold)}
          onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.5)")}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

// شارة ترخيص: شعار + خط فاصل + نص داخل بطاقة صغيرة
function TrustBadge({ logo, alt, logoHeight, text }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 10,
        padding: "10px 16px",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <img
        src={logo}
        alt={alt}
        style={{ height: logoHeight, width: "auto" }}
      />
      <p
        style={{
          color: "rgba(255,255,255,0.55)",
          fontFamily: "'Tajawal', sans-serif",
          fontSize: 13,
          margin: 0,
          borderRight: "1px solid rgba(255,255,255,0.12)",
          paddingRight: 12,
        }}
      >
        {text}
      </p>
    </div>
  );
}

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <footer
      style={{
        background: BRAND.dark,
        padding: isMobile ? "36px 1.5rem calc(40px + env(safe-area-inset-bottom))" : "48px 2rem 24px",
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))",
            gap: isMobile ? "24px" : "40px",
            marginBottom: 32,
            textAlign: isMobile ? "center" : "right",
            justifyItems: isMobile ? "center" : "stretch",
          }}
        >
          <div style={{ display: "flex", justifyContent: isMobile ? "center" : "flex-start" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <Logo size={100} />
            </div>
          </div>

          <FooterColumn title="قد يهمك" links={FOOTER_LINKS.destinations} />
          <FooterColumn title="روابط سريعة" links={FOOTER_LINKS.about} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isMobile ? "center" : "flex-start",
              width: "100%",
            }}
          >
            <h4
              style={{
                color: BRAND.white,
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 15,
                fontWeight: 700,
                margin: "0 0 16px",
              }}
            >
              تواصل معنا
            </h4>
            <a
              href="https://wa.me/966551810976"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                background: BRAND.teal,
                color: BRAND.white,
                padding: "10px 20px",
                borderRadius: 24,
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                width: isMobile ? "100%" : "fit-content",
                maxWidth: isMobile ? "280px" : "none",
              }}
            >
              <FaWhatsapp size={16} />
              واتساب
            </a>
          </div>
        </div>

        {/* الشارات */}
        <div
          style={{
            display: "flex",
            justifyContent: isMobile ? "center" : "flex-start",
            alignItems: "center",
            flexDirection: isMobile ? "column" : "row",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <TrustBadge
            logo={mciLogo}
            alt="وزارة التجارة"
            logoHeight={36}
            text={`سجل رقم: ${LICENSE_NUMBER}`}
          />
          <TrustBadge
            logo={sbcLogo}
            alt="المركز السعودي للأعمال"
            logoHeight={34}
            text="المركز السعودي للأعمال"
          />
        </div>

        <p
          style={{
            color: "rgba(255,255,255,0.3)",
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 13,
            margin: 0,
            textAlign: isMobile ? "center" : "right",
          }}
        >
          © 2026 سفره · جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}