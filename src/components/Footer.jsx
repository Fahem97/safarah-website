import { FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import { BRAND } from "../constants/brand";

const FOOTER_LINKS = {
  destinations: ["إندونيسيا", "تايلاند", "كيب تاون", "تركيا", "المالديف"],
  quick: ["التأشيرات", "خدماتنا", "اتصل بنا"],
};

const PATH_MAP = {
  "خدماتنا": "/about",
  "التأشيرات": "/visa-offers", 
  "اتصل بنا": "/contact",
  "إندونيسيا": "/destinations",
  "تايلاند": "/destinations",
  "كيب تاون": "/destinations",
  "تركيا": "/destinations",
  "المالديف": "/destinations",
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
      {links.map((link) => {
        const currentHref = PATH_MAP[link] || "/";

        return (
          <a
            key={link}
            href={currentHref}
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
            {link}
          </a>
        );
      })}
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: "#111120",
        padding: "48px 2rem 24px",
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <Logo size={34} />
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: BRAND.white,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2,
                }}
              >
                SAFARAH
              </span>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.45)",
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 13,
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              وكالة سفر سعودية مرخصة
              <br />
              ترخيص رقم 
            </p>
          </div>

          <FooterColumn title="الوجهات" links={FOOTER_LINKS.destinations} />
          <FooterColumn title="روابط سريعة" links={FOOTER_LINKS.quick} />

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
              تواصل معنا
            </h4>
            <a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#25D366",
                color: BRAND.white,
                padding: "10px 20px",
                borderRadius: 24,
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <FaWhatsapp size={16} />
              واتساب
            </a>
            <p
              style={{
                color: "rgba(255,255,255,0.45)",
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 13,
                margin: "12px 0 0",
              }}
            >
              موثّق في منصة الأعمال السعودية
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 13,
              margin: 0,
            }}
          >
            © 2026 سفرة · جميع الحقوق محفوظة
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.2)",
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 12,
              margin: 0,
            }}
          >
            مدعوم بمنصة سلة
          </p>
        </div>
      </div>
    </footer>
  );
}