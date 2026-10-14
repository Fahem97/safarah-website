import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import { MdCheckCircle, MdAccessTime, MdDescription } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../constants/brand";

function VisaCard({ visa }) {
  const [hovered, setHovered] = useState(false);

  const requirements = visa.requirements
    ? visa.requirements.split("\n").filter((r) => r.trim() !== "")
    : [];

  const whatsappMsg = encodeURIComponent(`مرحباً لاكجري سفره، أريد الاستفسار عن تأشيرة ${visa.country}`);

  return (
    <div
      style={{
        background: BRAND.white,
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.1)" : "0 4px 16px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
     {/* Header */}
<div style={{ 
  background: BRAND.dark, // لون واحد هادئ ومتناسق
  padding: "24px", 
  position: "relative" 
}}>
  <div style={{ position: "relative" }}>
    <h3 style={{ 
      fontFamily: "'Playfair Display', serif", 
      color: BRAND.white, 
      fontSize: 22, 
      margin: "0 0 12px", 
      fontWeight: 700 
    }}>
      {visa.country}
    </h3>
    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
      <span style={{ 
        fontFamily: "'Tajawal', sans-serif", 
        color: BRAND.gold, 
        fontSize: 28, 
        fontWeight: 800 
      }}>
        {visa.price}
      </span>
      <span style={{ 
        fontFamily: "'Tajawal', sans-serif", 
        color: "rgba(255,255,255,0.6)", 
        fontSize: 14 
      }}>
        ريال
      </span>
    </div>
  </div>
</div>

      {/* Content */}
      <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {requirements.length > 0 ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
              <MdDescription size={16} color={BRAND.teal} />
              <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 13, fontWeight: 700, color: BRAND.dark }}>المتطلبات الأساسية</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, marginBottom: 20 }}>
              {requirements.map((req, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <MdCheckCircle size={16} color={BRAND.teal} style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 14, color: BRAND.muted, lineHeight: 1.6 }}>{req}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p style={{ fontFamily: "'Tajawal', sans-serif", fontSize: 14, color: BRAND.muted, lineHeight: 1.7, flex: 1, marginBottom: 20 }}>
            {visa.requirements}
          </p>
        )}

        {/* CTA Button */}
        <a
          href={`https://wa.me/966551810976?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            width: "100%",
            padding: "13px",
            background: hovered ? BRAND.tealDark : BRAND.teal,
            color: BRAND.white,
            border: "none",
            borderRadius: 12,
            fontFamily: "'Tajawal', sans-serif",
            fontSize: 15,
            fontWeight: 700,
            textDecoration: "none",
            transition: "background 0.2s",
            boxSizing: "border-box",
          }}
        >
          <FaWhatsapp size={17} />
          استفسر الآن
        </a>
      </div>
    </div>
  );
}

export default function VisaOffers() {
  const [visas, setVisas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVisas() {
      try {
        const snapshot = await getDocs(collection(db, "visas"));
        const data = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((v) => v && v.country);
        setVisas(data);
      } catch (error) {
        console.error("خطأ في جلب التأشيرات:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchVisas();
  }, []);

  return (
    <div style={{ minHeight: "100vh", paddingTop: 110, background: BRAND.offWhite, direction: "rtl" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem 80px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ color: BRAND.teal, fontFamily: "'Tajawal', sans-serif", fontSize: 14, fontWeight: 700, letterSpacing: 2 }}>
           
          </span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: "clamp(2rem, 4vw, 2.8rem)", margin: "10px 0 14px" }}>
            التأشيرات المتاحة
          </h1>
          <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16, maxWidth: 440, margin: "0 auto" }}>
            نساعدك في استخراج تأشيرتك بسهولة وسرعة — تواصل معنا وسنتولى كل الإجراءات
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{
              width: 40, height: 40,
              border: `3px solid ${BRAND.tealLight}`,
              borderTop: `3px solid ${BRAND.teal}`,
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 16px",
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif" }}>جاري تحميل التأشيرات...</p>
          </div>
        )}

        {/* Grid */}
        {!loading && visas.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16 }}>
            لا توجد تأشيرات بعد — أضف من لوحة التحكم
          </div>
        )}

        {!loading && visas.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {visas.map((visa) => (
              <VisaCard key={visa.id} visa={visa} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}