import { useState, useEffect } from "react";
import { MdFilterList } from "react-icons/md";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import DestinationCard from "../components/DestinationCard";
import { BRAND } from "../constants/brand";

const FILTERS = ["الكل", "الأكثر طلباً", "عرض محدود", "جديد", "فاخر", "مميز"];

export default function Destinations() {
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const snapshot = await getDocs(collection(db, "destinations"));
        const firebaseData = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((dest) => dest && dest.id && (dest.title || dest.name));
        setDestinations(firebaseData);
      } catch (error) {
        console.error("خطأ في جلب الوجهات:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDestinations();
  }, []);

  const filtered =
    activeFilter === "الكل"
      ? destinations
      : destinations.filter((d) => d.tag === activeFilter);

  return (
    <div style={{ minHeight: "100vh", background: BRAND.offWhite, paddingTop: 100, direction: "rtl" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>

        <div style={{ marginBottom: 48, textAlign: "center" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 12px" }}>
            وجهاتنا السياحية
          </h1>
          <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            اختر وجهتك المثالية من أكثر من 20 وجهة حول العالم
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40, alignItems: "center" }}>
          <MdFilterList size={20} color={BRAND.muted} />
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                background: activeFilter === filter ? BRAND.teal : BRAND.white,
                color: activeFilter === filter ? BRAND.white : BRAND.muted,
                border: `1.5px solid ${activeFilter === filter ? BRAND.teal : "#E5E7EB"}`,
                padding: "7px 18px", borderRadius: 20, fontSize: 13,
                fontFamily: "'Tajawal', sans-serif", cursor: "pointer", fontWeight: 600, transition: "all 0.2s",
              }}
            >
              {filter}
            </button>
          ))}
        </div>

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
            <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif" }}>جاري تحميل الوجهات...</p>
          </div>
        )}

        {!loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, paddingBottom: 80 }}>
            {filtered.length > 0 ? (
              filtered.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))
            ) : (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "60px 0", color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16 }}>
                {destinations.length === 0 ? "لا توجد وجهات بعد — أضف وجهات من لوحة التحكم" : "لا توجد وجهات في هذه الفئة حالياً"}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}