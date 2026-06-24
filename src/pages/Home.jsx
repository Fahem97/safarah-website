import HeroSection from "../components/HeroSection";
import DestinationCard from "../components/DestinationCard";
import FeatureCard from "../components/FeatureCard";
import CTASection from "../components/CTASection";
import PromoBanner from "../components/PromoBanner";
import { destinations } from "../constants/destinations";
import { features } from "../constants/features";
import { BRAND } from "../constants/brand";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PromoBanner />
      <DestinationsPreview />
      <FeaturesSection />
      <CTASection />
    </main>
  );
}

function DestinationsPreview() {
  return (
    <section
      style={{
        padding: "80px 2rem",
        background: BRAND.offWhite,
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span
            style={{
              color: BRAND.teal,
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 50,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            وجهاتنا المميزة
          </span>
          <p
            style={{
              color: BRAND.muted,
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 15,
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            نقدّم لك أفضل الباقات السياحية بأسعار تنافسية وخدمة لا تُنسى
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {destinations.slice(0, 3).map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 36 }}>
          <a
            href="/destinations"
            style={{
              display: "inline-block",
              border: `1.5px solid ${BRAND.teal}`,
              color: BRAND.teal,
              padding: "12px 32px",
              borderRadius: 32,
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 15,
              fontWeight: 700,
              textDecoration: "none",
              transition: "all 0.2s",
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
            عرض كل الوجهات
          </a>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section
      style={{
        background: BRAND.dark,
        padding: "80px 2rem",
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span
            style={{
              color: BRAND.teal,
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            لماذا سفرة؟
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: BRAND.white,
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              margin: "12px 0 0",
            }}
          >
            تجربة سفر استثنائية
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {features.map((f) => (
            <FeatureCard key={f.id} Icon={f.Icon} title={f.title} desc={f.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}