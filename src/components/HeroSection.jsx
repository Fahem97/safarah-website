import { MdFlight } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../constants/brand";

const STATS = [
  { value: "+ 5", label: "تقييم خدمتنا" },
  { value: "+ 20", label: "وجهة سياحية" },
  { value: "+ 30", label: "عميل سعيد" },
];

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: BRAND.dark,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        direction: "rtl",
        paddingTop: "92px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "55%",
          height: "100%",
          background: `linear-gradient(135deg, ${BRAND.teal}22 0%, ${BRAND.teal}08 100%)`,
          clipPath: "polygon(100% 0, 100% 100%, 30% 100%)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "40%",
          height: "50%",
          background: `linear-gradient(135deg, ${BRAND.gold}15 0%, transparent 100%)`,
          clipPath: "polygon(0 100%, 100% 100%, 0 30%)",
          zIndex: 1,
        }}
      />
      
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.4) 100%), url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          opacity: 0.7,
          zIndex: 0,
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "2rem",
          width: "100%",
          position: "relative",
          zIndex: 2,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div 
          style={{ 
            maxWidth: 700, 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            textAlign: "center" 
          }}
        >
          <h1
            style={{
              fontFamily: "'Tajawal', sans-serif",
              color: BRAND.white,
              fontSize: "clamp(2rem, 5vw, 3.6rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "0 0 4px",
            }}
          >
            اكتشف العالم 
          </h1>
          
          <h1
            style={{
              fontFamily: "'Tajawal', sans-serif",
              color: BRAND.teal,
              fontSize: "clamp(2.2rem, 3vw, 4.2rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "0 0 24px",
            }}
          >
            مع سفره 
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              fontFamily: "'Tajawal', sans-serif",
              fontSize: "1.15rem",
              lineHeight: 1.8,
              maxWidth: 540,
              marginBottom: 36,
            }}
          >
            رحلات مصممة خصيصاً لك، بأعلى معايير الجودة والفخامة. من الحجز حتى
            العودة —  سفره معك في كل خطوة.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="/destinations"
              style={{
                background: BRAND.teal,
                color: BRAND.white,
                padding: "14px 36px",
                borderRadius: 32,
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                textDecoration: "none",
                transition: "all 0.2s",
                display: "inline-block",
                boxShadow: "0 4px 14px rgba(0, 140, 164, 0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = BRAND.tealDark;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = BRAND.teal;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              استكشف الوجهات
            </a>
            <a
              href="https://wa.me/966551810976"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: `1.5px solid ${BRAND.teal}`,
                color: BRAND.white,
                padding: "14px 32px",
                borderRadius: 32,
                fontFamily: "'Tajawal', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                textDecoration: "none",
                transition: "all 0.2s",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${BRAND.teal}15`;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <FaWhatsapp size={18} />
              تواصل واتساب
            </a>
          </div>

          <div style={{ display: "flex", gap: 48, marginTop: 56, justifyContent: "center", flexWrap: "wrap" }}>
            {STATS.map(({ value, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    color: BRAND.gold,
                    fontFamily: "'Tajawal', sans-serif",
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    direction: "ltr",
                    unicodeBidi: "isolate",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "'Tajawal', sans-serif",
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}