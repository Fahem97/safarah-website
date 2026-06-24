import { MdVerified, MdGroups, MdStars, MdSupportAgent } from "react-icons/md";
import CTASection from "../components/CTASection";
import { BRAND } from "../constants/brand";

const STATS = [
  { Icon: MdGroups, value: "+30", label: "عميل سعيد" },
  { Icon: MdStars, value: "4.4 ", label: "متوسط التقييم" },
  { Icon: MdVerified, value: "+20", label: "وجهة سياحية" },
  { Icon: MdSupportAgent, value: "24/7", label: "دعم فني" },
];

export default function About() {
  return (
    <div style={{ minHeight: "100vh", background: BRAND.offWhite, paddingTop: 100, direction: "rtl" }}>
      {/* Hero */}
      <div style={{ background: BRAND.dark, padding: "64px 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.white, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 16px" }}>
            من نحن
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Tajawal', sans-serif", fontSize: 17, lineHeight: 1.9 }}>
            سفرة وكالة سفر سعودية مرخصة من وزارة التجاره برقم <span style={{ color: BRAND.gold, fontWeight: 700 }}>0</span>، نقدم تجارب سياحية استثنائية تجمع بين الفخامة والجودة والأسعار التنافسية.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 1100, margin: "-32px auto 0", padding: "0 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {STATS.map(({ Icon, value, label }) => (
            <div
              key={label}
              style={{
                background: BRAND.white,
                borderRadius: 14,
                padding: "24px 20px",
                textAlign: "center",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <Icon size={32} color={BRAND.teal} style={{ marginBottom: 10 }} />
              <div style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: 28, fontWeight: 700 }}>{value}</div>
              <div style={{ fontFamily: "'Tajawal', sans-serif", color: BRAND.muted, fontSize: 14, marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div style={{ maxWidth: 800, margin: "64px auto", padding: "0 2rem" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", margin: "0 0 20px" }}>
          قصتنا
        </h2>
        <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16, lineHeight: 2, marginBottom: 16 }}>
          انطلقت سفرة من رؤية بسيطة: أن يحصل كل مسافر سعودي على تجربة سفر مصممة خصيصاً له، بعيداً عن الباقات المجمّعة التي لا تناسب الجميع.
        </p>
        <p style={{ color: BRAND.muted, fontFamily: "'Tajawal', sans-serif", fontSize: 16, lineHeight: 2 }}>
          نؤمن بأن كل رحلة هي ذكرى تدوم للأبد، لذا نضع قلبنا في كل تفصيلة — من اختيار الفندق إلى تنظيم الجداول والنقل والتأشيرات.
        </p>
      </div>

      <CTASection />
    </div>
  );
}