import { useState, useEffect } from "react";
import { FaPercent, FaPlane, FaChevronRight, FaChevronLeft, FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../constants/brand";

const OFFERS = [
  {
    id: 1,
    badge: "عرض خاص",
    title: "خصم 20% على استخراج التأشيرات السياحية البريطانية",
    subtitle: "يسري العرض لفترة محدودة، تواصل معنا الآن ودع كافة الإجراءات والطلبات علينا.",
    icon: <FaPercent />,
    whatsappMessage: "مرحباً سفارة، أريد الاستفسار عن عرض خصم 20% على التأشيرة البريطانية"
  },
  {
    id: 2,
    badge: "باقات صيف 2026",
    title: "رحلة كوالالمبور ولنكاوي الفاخرة شاملة الطيران والفنادق",
    subtitle: "استمتع بـ 8 أيام من الخيال والرفاهية بأسعار تبدأ من 3900 ريال فقط.",
    icon: <FaPlane />,
    whatsappMessage: "مرحباً سفارة، أريد الاستفسار عن باقة رحلة كوالالمبور ولنكاوي الفاخرة"
  }
];

export default function PromoBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === OFFERS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? OFFERS.length - 1 : prev - 1));
  };

  const currentOffer = OFFERS[currentIndex];

  return (
    <div 
      style={{ 
        width: "100%", 
        background: BRAND.offWhite, 
        padding: "40px 0 20px", 
        direction: "rtl" 
      }}
    >
      <div 
        style={{ 
          maxWidth: 1200, 
          margin: "0 auto", 
          padding: "0 2rem",
          position: "relative"
        }}
      >
        <div 
          style={{ 
            background: `linear-gradient(135deg, ${BRAND.dark} 0%, #1c2e35 100%)`,
            borderRadius: 16,
            padding: "32px 40px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
            borderRight: `5px solid ${BRAND.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
            position: "relative",
            overflow: "hidden"
          }}
        >
          <div style={{ position: "absolute", top: "-20px", left: "-20px", width: 150, height: 150, borderRadius: "50%", background: `rgba(212, 175, 55, 0.02)`, pointerEvents: "none" }} />

          <div style={{ flex: "1 1 500px", display: "flex", gap: 20, alignItems: "flex-start" }}>
            <div 
              style={{ 
                background: "rgba(212, 175, 55, 0.1)", 
                color: BRAND.gold, 
                padding: "14px", 
                borderRadius: 12, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                fontSize: 20,
                marginTop: 4
              }}
            >
              {currentOffer.icon}
            </div>

            <div>
              <span 
                style={{ 
                  background: BRAND.gold, 
                  color: BRAND.white, 
                  fontSize: 11, 
                  fontWeight: 700, 
                  padding: "3px 10px", 
                  borderRadius: 20, 
                  fontFamily: "'Tajawal', sans-serif",
                  display: "inline-block",
                  marginBottom: 10
                }}
              >
                {currentOffer.badge}
              </span>
              <h3 
                style={{ 
                  color: BRAND.white, 
                  fontSize: 20, 
                  margin: "0 0 8px 0", 
                  fontFamily: "'Tajawal', sans-serif", 
                  fontWeight: 700,
                  lineHeight: "1.5"
                }}
              >
                {currentOffer.title}
              </h3>
              <p 
                style={{ 
                  color: "#9ca3af", 
                  fontSize: 14, 
                  margin: 0, 
                  fontFamily: "'Tajawal', sans-serif",
                  lineHeight: "1.6"
                }}
              >
                {currentOffer.subtitle}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={handleNext} style={{ background: "rgba(255,255,255,0.05)", border: "none", color: BRAND.white, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"} onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}><FaChevronRight size={12} /></button>
              <button onClick={handlePrev} style={{ background: "rgba(255,255,255,0.05)", border: "none", color: BRAND.white, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "0.2s" }} onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"} onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}><FaChevronLeft size={12} /></button>
            </div>

            <a 
              href={`https://wa.me/966500000000?text=${encodeURIComponent(currentOffer.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                background: BRAND.teal, 
                color: BRAND.white, 
                padding: "12px 28px", 
                borderRadius: 24, 
                fontFamily: "'Tajawal', sans-serif", 
                fontSize: 14, 
                fontWeight: 700, 
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 4px 12px rgba(26, 175, 190, 0.2)",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <FaWhatsapp size={16} />
              استفد من العرض الآن
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}