import { useState } from "react";
import { MdOutlineLocationOn, MdStar, MdClose, MdCheckCircle } from "react-icons/md";
import { BRAND } from "../constants/brand";

// يضيف "ريال" فقط إن لم تكن موجودة في السعر المخزَّن
const withCurrency = (p) => (String(p).includes("ريال") ? String(p) : `${p} ريال`);

export default function DestinationCard({ destination }) {
  const [isDetailsHovered, setIsDetailsHovered] = useState(false);
  const [isBookHovered, setIsBookHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const whatsappNumber = "966551810976";
  const destinationTitle = destination.title || destination.name;
  const imageSrc = destination.image || destination.img || destination.src;
  const destinationDesc = destination.desc || destination.description;

  // تحويل حقل includes من نص مفصول بسطر جديد إلى مصفوفة
  const includesList = destination.includes
    ? destination.includes.split("\n").filter((line) => line.trim() !== "")
    : [];

  const basicMessage = encodeURIComponent(`مرحباً سفَرة، أرغب في الاستفسار وحجز بكج رحلة إلى: ${destinationTitle}`);
  const modalMessage = encodeURIComponent(`مرحباً سَفَرة، اطلعت على تفاصيل بكج (${destinationTitle}) وأرغب في إتمام الحجز.`);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${basicMessage}`;
  const modalWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${modalMessage}`;

  return (
    <>
      {/* الكارد الرئيسي */}
      <div
        style={{
          background: BRAND.white,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
        }}
      >
        {/* الصورة — مصغّرة */}
        <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
          <img
            src={imageSrc}
            alt={destinationTitle}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          
        </div>

        <div style={{ padding: "12px 16px 16px" }}>
          {/* عنوان الوجهة */}

          <h3 style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 18, color: BRAND.dark, margin: "0 0 6px", fontWeight: 700 }}>
            {destinationTitle}
          </h3>

          {destinationDesc && (
            <p style={{
              fontFamily: "'Tajawal', sans-serif", fontSize: 13, color: BRAND.muted,
              margin: "0 0 14px", lineHeight: 1.6,
              display: "-webkit-box", WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical", overflow: "hidden"
            }}>
              {destinationDesc}
            </p>
          )}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #F3F4F6", paddingTop: 12, marginBottom: 14 }}>
            <div>
              <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 11, color: BRAND.muted, display: "block" }}>تبدأ من</span>
              <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 18, fontWeight: 800, color: BRAND.dark }}>
                {destination.price ? withCurrency(destination.price) : ""}
              </span>
            </div>
            <div style={{ textAlign: "left" }}>
              <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 11, color: BRAND.muted, display: "block" }}>المدة</span>
              <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 14, fontWeight: 600, color: BRAND.dark }}>
                {destination.duration || "8 أيام"}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              style={{
                flex: 1, background: isDetailsHovered ? BRAND.dark : "transparent",
                border: `1.5px solid ${BRAND.dark}`, color: isDetailsHovered ? BRAND.white : BRAND.dark,
                padding: "10px", borderRadius: 12, fontFamily: "'Tajawal', sans-serif",
                fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease",
              }}
              onMouseEnter={() => setIsDetailsHovered(true)}
              onMouseLeave={() => setIsDetailsHovered(false)}
              onClick={() => setIsModalOpen(true)}
            >
              التفاصيل
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, background: isBookHovered ? BRAND.teal : "transparent",
                border: `1.5px solid ${BRAND.teal}`, color: isBookHovered ? BRAND.white : BRAND.teal,
                padding: "10px", borderRadius: 12, fontFamily: "'Tajawal', sans-serif",
                fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center",
                transition: "all 0.2s ease", boxSizing: "border-box"
              }}
              onMouseEnter={() => setIsBookHovered(true)}
              onMouseLeave={() => setIsBookHovered(false)}
            >
              احجز الآن
            </a>
          </div>
        </div>
      </div>

      {/* Modal التفاصيل */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
            backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(5px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 9999, direction: "rtl"
          }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            style={{
              background: BRAND.white, width: "90%", maxWidth: "550px",
              borderRadius: "24px", overflow: "hidden",
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)", position: "relative",
              maxHeight: "90vh", overflowY: "auto"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                position: "absolute", top: 15, right: 15,
                background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%",
                width: 36, height: 36, display: "flex", alignItems: "center",
                justifyContent: "center", cursor: "pointer", zIndex: 10,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}
            >
              <MdClose size={20} color={BRAND.dark} />
            </button>

            {/* صورة الـ Modal */}
            <div style={{ width: "100%", height: 220, position: "relative" }}>
              <img src={imageSrc} alt={destinationTitle} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, left: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)", padding: "20px 24px" }}>
                <h2 style={{ fontFamily: "'Tajawal', sans-serif", color: BRAND.white, margin: 0, fontSize: 22, fontWeight: 700 }}>
                  تفاصيل رحلة {destinationTitle}
                </h2>
              </div>
            </div>

            <div style={{ padding: 24 }}>
              {/* معلومات سريعة */}
              <div style={{ display: "flex", gap: 16, marginBottom: 20, background: BRAND.offWhite, padding: "12px 16px", borderRadius: 12 }}>
                <div>
                  <span style={{ fontSize: 11, color: BRAND.muted, display: "block", fontFamily: "'Tajawal', sans-serif" }}>الوجهة</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.dark, fontFamily: "'Tajawal', sans-serif" }}>{destinationTitle}</span>
                </div>
                <div style={{ borderLeft: "1px solid #E5E7EB" }} />
                <div>
                  <span style={{ fontSize: 11, color: BRAND.muted, display: "block", fontFamily: "'Tajawal', sans-serif" }}>المدة</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.dark, fontFamily: "'Tajawal', sans-serif" }}>{destination.duration || "8 أيام"}</span>
                </div>
                <div style={{ borderLeft: "1px solid #E5E7EB" }} />
                <div>
                  <span style={{ fontSize: 11, color: BRAND.muted, display: "block", fontFamily: "'Tajawal', sans-serif" }}>السعر</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.teal, fontFamily: "'Tajawal', sans-serif" }}>{destination.price ? withCurrency(destination.price) : ""}</span>
                </div>
              </div>

              {/* يشتمل البرنامج على */}
              <h4 style={{ fontFamily: "'Tajawal', sans-serif", color: BRAND.dark, margin: "0 0 12px", fontSize: 15, fontWeight: 700 }}>
                يشمل البرنامج السياحي :
              </h4>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
                {includesList.length > 0 ? (
                  includesList.map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <MdCheckCircle size={18} color={BRAND.teal} />
                      <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 14, color: BRAND.muted }}>{item}</span>
                    </div>
                  ))
                ) : (
                  // fallback إذا ما في includes في Firebase
                  <>
                    {["حجوزات فنادق 4 أو 5 نجوم مع الإفطار اليومي", "جولات سياحية يومية بسيارة خاصة", "استقبال وتوديع من وإلى المطار", "شرائح إنترنت مجانية وهدايا تذكارية"].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <MdCheckCircle size={18} color={BRAND.teal} />
                        <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 14, color: BRAND.muted }}>{item}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* أزرار */}
              <div style={{ display: "flex", gap: 12 }}>
                <a
                  href={modalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 2, background: BRAND.teal, color: BRAND.white, padding: 14,
                    borderRadius: 12, fontFamily: "'Tajawal', sans-serif", fontSize: 14,
                    fontWeight: 700, textDecoration: "none", textAlign: "center", boxSizing: "border-box"
                  }}
                >
                  تأكيد الحجز عبر الواتساب
                </a>
                <button
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    flex: 1, background: "#F3F4F6", border: "none", color: BRAND.dark,
                    padding: 14, borderRadius: 12, fontFamily: "'Tajawal', sans-serif",
                    fontSize: 14, fontWeight: 700, cursor: "pointer"
                  }}
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}