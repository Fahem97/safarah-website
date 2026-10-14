import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "../constants/brand";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

// 👇 غيّر الرقم هنا (بصيغة دولية بدون + أو صفر البداية، مثال: 9665XXXXXXXX)
const WHATSAPP_NUMBER = "9665XXXXXXXX";

export default function PromoBanner() {
  const [ads, setAds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchAds = async () => {
      const querySnapshot = await getDocs(collection(db, "ads"));
      setAds(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchAds();
  }, []);

  // إضافة خاصية التغيير التلقائي كل 5 ثواني
  useEffect(() => {
    if (ads.length <= 1) return; // لا يعمل التايمر إذا كان هناك إعلان واحد أو لا يوجد

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === ads.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer); // تنظيف التايمر عند إغلاق المكون
  }, [ads.length]);

  if (ads.length === 0) return null;
  const currentOffer = ads[currentIndex];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `مرحباً، أرغب بالاستفسار عن العرض: ${currentOffer.title}`
  )}`;

  return (
    <div
      style={{
        width: "100%",
        background: BRAND.offWhite,
        padding: "40px 0 20px",
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            background: `linear-gradient(120deg, ${BRAND.dark} 0%, ${BRAND.charcoal} 55%, ${BRAND.dark} 100%)`,
            borderRadius: 20,
            padding: "36px 44px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
            border: `1px solid rgba(245, 169, 74, 0.18)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 28,
          }}
        >
          {/* لمسة ذهبية/برتقالية زخرفية في الخلفية */}
          <div
            style={{
              position: "absolute",
              top: -70,
              left: -70,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(245,169,74,0.18) 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -90,
              right: -60,
              width: 240,
              height: 240,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(217,134,43,0.12) 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 20, zIndex: 1 }}>
            <div
              style={{
                background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealDark})`,
                color: BRAND.white,
                padding: "8px 18px",
                borderRadius: 10,
                fontSize: 24,
                fontWeight: "bold",
                boxShadow: `0 6px 18px rgba(217, 134, 43, 0.35)`,
              }}
            >
              {currentOffer.discount}
            </div>
          </div>

          <div style={{ flex: "1 1 400px", zIndex: 1 }}>
            <h3
              style={{
                color: BRAND.white,
                fontSize: 24,
                margin: "0 0 8px 0",
                fontWeight: 700,
              }}
            >
              {currentOffer.title}
            </h3>
            <p
              style={{
                color: "#B5B5B5",
                fontSize: 16,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {currentOffer.desc}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              zIndex: 1,
            }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealDark})`,
                color: BRAND.white,
                padding: "13px 26px",
                borderRadius: 26,
                textDecoration: "none",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 16,
                boxShadow: `0 6px 18px rgba(217, 134, 43, 0.4)`,
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04)";
                e.currentTarget.style.boxShadow = `0 8px 22px rgba(217, 134, 43, 0.55)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = `0 6px 18px rgba(217, 134, 43, 0.4)`;
              }}
            >
              <FaWhatsapp size={20} />
              تواصل عبر واتساب
            </a>

            {/* مؤشرات الإعلانات */}
            {ads.length > 1 && (
              <div style={{ display: "flex", gap: 8 }}>
                {ads.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    aria-label={`إعلان ${i + 1}`}
                    style={{
                      width: i === currentIndex ? 22 : 8,
                      height: 8,
                      borderRadius: 4,
                      border: "none",
                      cursor: "pointer",
                      background:
                        i === currentIndex
                          ? BRAND.teal
                          : "rgba(255,255,255,0.25)",
                      transition: "all 0.25s ease",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}