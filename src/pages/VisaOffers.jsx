import { MdCheckCircle, MdAccessTime, MdDescription } from "react-icons/md";
import { BRAND } from "../constants/brand";

const VISAS = [
  { country: "THAILAND", flag: "تايلند", duration: "30 يوم", type: "تأشيرة عند الوصول", price: "مجاناً", processing: "فوري", features: ["لا تحتاج حجز مسبق", "قابلة للتمديد", "لجميع الجنسيات"] },
  { country: "INDONESIA", flag: "إندونيسيا", duration: "30 يوم", type: "تأشيرة إلكترونية", price: "250 ريال", processing: "1-3 أيام", features: ["تأشيرة إلكترونية مسبقة", "قابلة للتمديد مرة واحدة", "لجميع الجنسيات"] },
  { country: "TURKEY", flag: "تركيا", duration: "90 يوم", type: "تأشيرة إلكترونية", price: "250 ريال", processing: "24 ساعة", features: ["تأشيرة e-Visa", "دخول متعدد", "مناسبة للسياحة والعمل"] },
  { country: "GEORGIA", name: "جورجيا", flag: "جورجيا", duration: "365 يوم", type: "بدون تأشيرة", price: "مجاناً", processing: "فوري", features: ["دخول بدون تأشيرة", "إقامة سنة كاملة", "مناسبة للرحالة"] },
];

function VisaCard({ visa }) {
  const whatsappNumber = "966551810976"; 
  const message = encodeURIComponent(`مرحباً سفَرة، أرغب في الاستفسار عن إجراءات ومتطلبات تأشيرة لـ: ${visa.flag || visa.country}`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div
      style={{
        background: BRAND.white,
        borderRadius: 16,
        padding: "24px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.07)";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <span style={{ fontSize: 32 }}>{visa.flag}</span>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: BRAND.dark, margin: "6px 0 4px" }}>{visa.country}</h3>
          <span style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 13 }}>{visa.type}</span>
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ color: visa.price === "مجاناً" ? BRAND.teal : BRAND.gold, fontWeight: 700, fontSize: 18, fontFamily: "'Tajawal', sans-serif" }}>{visa.price}</div>
          <div style={{ color: BRAND.muted, fontSize: 12, fontFamily: "'Tajawal', sans-serif" }}>السعر</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <MdAccessTime size={16} color={BRAND.teal} />
          <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 13, color: BRAND.muted }}>{visa.processing}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <MdDescription size={16} color={BRAND.teal} />
          <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 13, color: BRAND.muted }}>{visa.duration}</span>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 14 }}>
        {visa.features.map((f) => (
          <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <MdCheckCircle size={15} color={BRAND.teal} />
            <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 13, color: BRAND.muted }}>{f}</span>
          </div>
        ))}
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          width: "100%",
          marginTop: 16,
          background: "transparent",
          border: `1.5px solid ${BRAND.teal}`,
          color: BRAND.teal,
          padding: "10px",
          borderRadius: 10,
          fontFamily: "'Tajawal', sans-serif",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          textDecoration: "none",
          textAlign: "center",
          transition: "all 0.2s",
          boxSizing: "border-box"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = BRAND.teal;
          e.currentTarget.style.color = BRAND.white;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = BRAND.teal;
        }}
      >
        استفسر الآن
      </a>
    </div>
  );
}

export default function VisaOffers() {
  return (
    <div style={{ minHeight: "100vh", background: BRAND.offWhite, paddingTop: 100, direction: "rtl" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 12px" }}>
            عروض التأشيرات
          </h1>
          <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            نساعدك في الحصول على تأشيرتك بسهولة وسرعة لأكثر من 20 دولة
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
          {VISAS.map((visa) => (
            <VisaCard key={visa.country} visa={visa} />
          ))}
        </div>
      </div>
    </div>
  );
}