import { useState } from "react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { MdSend, MdCheckCircle } from "react-icons/md";
import { BRAND } from "../constants/brand";

const WHATSAPP_NUMBER = "966551810976";
const CONTACT_EMAIL = "safarahluxury@gmail.com";
const FONT = "'Tajawal', sans-serif";

const CONTACT_INFO = [
  { Icon: FaWhatsapp, label: "واتساب", value: "+966 551 810 976", href: `https://wa.me/${WHATSAPP_NUMBER}`, color: "#25D366", external: true },
  { Icon: FaPhone, label: "هاتف", value: "+966 551 810 976", href: `tel:+${WHATSAPP_NUMBER}`, color: BRAND.teal },
  { Icon: FaEnvelope, label: "بريد إلكتروني", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, color: BRAND.gold },
  { Icon: FaMapMarkerAlt, label: "العنوان", value: "الدمام، المملكة العربية السعودية", href: null, color: "#EF4444" },
];

const FIELDS = [
  { key: "name", placeholder: "الاسم الكامل", type: "text", autoComplete: "name", maxLength: 80 },
  { key: "phone", placeholder: "رقم الجوال", type: "tel", autoComplete: "tel", maxLength: 20 },
  { key: "destination", placeholder: "الوجهة المطلوبة (مثال: تايلاند)", type: "text", autoComplete: "off", maxLength: 80 },
];

const EMPTY_FORM = { name: "", phone: "", destination: "", message: "" };
const MAX_MESSAGE = 900;

function toEnglishDigits(str) {
  return str.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function normalizePhone(raw) {
  let p = toEnglishDigits(raw).replace(/[\s\-()]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (/^05\d{8}$/.test(p)) return "+966" + p.slice(1);
  if (/^5\d{8}$/.test(p)) return "+966" + p;
  if (/^966\d{9}$/.test(p)) return "+" + p;
  return p;
}

const isValidPhone = (p) => /^\+?\d{9,15}$/.test(p);

const lift = (e) => {
  e.currentTarget.style.transform = "translateY(-3px)";
  e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.09)";
};
const drop = (e) => {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.05)";
};

function InfoCard({ Icon, label, value, href, color, external }) {
  const content = (
    <>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: `${color}18`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={20} color={color} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12, color: BRAND.muted, fontFamily: FONT, marginBottom: 3 }}>{label}</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: BRAND.dark, fontFamily: FONT, wordBreak: "break-word" }}>
          {value}
        </div>
      </div>
    </>
  );

  const cardStyle = {
    background: BRAND.white,
    borderRadius: 16,
    padding: "20px 24px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    display: "flex",
    alignItems: "center",
    gap: 16,
    textDecoration: "none",
    transition: "transform 0.2s, box-shadow 0.2s",
  };

  if (!href) return <div style={cardStyle}>{content}</div>;

  return (
    <a
      href={href}
      style={{ ...cardStyle, cursor: "pointer" }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={lift}
      onMouseLeave={drop}
    >
      {content}
    </a>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [trap, setTrap] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(null);

  const setField = (key) => (e) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const baseInput = (key) => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: `1.5px solid ${focused === key ? BRAND.teal : "#E5E7EB"}`,
    fontSize: 15,
    fontFamily: FONT,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
    background: focused === key ? `${BRAND.teal}06` : "#fff",
    textAlign: "right",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (trap) {
      setSent(true);
      return;
    }

    const name = formData.name.trim();
    const destination = formData.destination.trim();
    const message = formData.message.trim();
    const phone = normalizePhone(formData.phone);

    if (!name || !destination || !message) {
      setError("فضلاً عبّئ جميع الحقول.");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("رقم الجوال غير صحيح، تأكد منه وحاول مرة ثانية.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addDoc(collection(db, "messages"), {
        name,
        phone,
        destination,
        message,
        status: "جديد",
        createdAt: serverTimestamp(),
      });
      setSent(true);
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error("send message failed:", err);
      setError("حدث خطأ أثناء الإرسال، حاول مجدداً أو تواصل معنا عبر واتساب.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        paddingTop: 110,
        paddingBottom: 80,
        backgroundColor: BRAND.offWhite,
        minHeight: "100vh",
        direction: "rtl",
        overflowX: "hidden", // منع التمرير الأفقي نهائياً
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.25rem" }}>
        {/* العنوان */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              color: BRAND.dark,
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              margin: "0 0 12px",
            }}
          >
            تواصل معنا
          </h1>
          <p style={{ color: BRAND.muted, fontFamily: FONT, fontSize: 16, maxWidth: 440, margin: "0 auto" }}>
            فريقنا جاهز لمساعدتك في تصميم رحلة أحلامك — تواصل معنا الآن
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 32,
            alignItems: "start",
          }}
        >
          {/* معلومات التواصل */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {CONTACT_INFO.map((item) => (
              <InfoCard key={item.label} {...item} />
            ))}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealDark})`,
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <FaWhatsapp size={28} color="#fff" />
              <div>
                <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontFamily: FONT }}>تواصل فوري</div>
                <div style={{ color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: FONT }}>
                  ابدأ محادثة على واتساب
                </div>
              </div>
            </a>
          </div>

          {/* النموذج */}
          <div
            style={{
              background: BRAND.white,
              borderRadius: 20,
              padding: "clamp(24px, 5vw, 36px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.07)",
            }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "48px 0" }} role="status">
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    background: `${BRAND.teal}18`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <MdCheckCircle size={40} color={BRAND.teal} />
                </div>
                <h3 style={{ fontFamily: FONT, color: BRAND.dark, fontSize: 20, fontWeight: 700, margin: "0 0 10px" }}>
                  وصلنا طلبك، شكراً لك!
                </h3>
                <p style={{ color: BRAND.muted, fontFamily: FONT, fontSize: 15, margin: "0 0 28px" }}>
                  راح يتواصل معك فريقنا خلال 24 ساعة
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  style={{
                    background: BRAND.teal,
                    color: "#fff",
                    border: "none",
                    padding: "12px 32px",
                    borderRadius: 12,
                    fontFamily: FONT,
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  إرسال استفسار آخر
                </button>
              </div>
            ) : (
              <>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: BRAND.dark,
                    fontSize: 22,
                    margin: "0 0 28px",
                  }}
                >
                  أرسل استفساراتك
                </h2>

                <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {FIELDS.map((field) => {
                    const isPhone = field.type === "tel";
                    return (
                      <input
                        key={field.key}
                        type={field.type}
                        inputMode={isPhone ? "tel" : undefined}
                        autoComplete={field.autoComplete}
                        maxLength={field.maxLength}
                        placeholder={field.placeholder}
                        aria-label={field.placeholder}
                        required
                        value={formData[field.key]}
                        onChange={setField(field.key)}
                        onFocus={() => setFocused(field.key)}
                        onBlur={() => setFocused(null)}
                        style={{
                          ...baseInput(field.key),
                          direction: isPhone && formData.phone ? "ltr" : "rtl",
                        }}
                      />
                    );
                  })}

                  <textarea
                    placeholder="اكتب تفاصيل رحلتك..."
                    aria-label="تفاصيل الرحلة"
                    required
                    rows={4}
                    maxLength={MAX_MESSAGE}
                    value={formData.message}
                    onChange={setField("message")}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    style={{ ...baseInput("message"), resize: "none" }}
                  />

                  {/* فخ للبوتات بطريقة آمنة لا تسبب سحب أفقي */}
                  <div style={{ opacity: 0, position: "absolute", top: 0, left: 0, height: 0, width: 0, zIndex: -1, overflow: "hidden" }} aria-hidden="true">
                    <label htmlFor="website-trap">Website</label>
                    <input
                      id="website-trap"
                      type="text"
                      name="website"
                      value={trap}
                      onChange={(e) => setTrap(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {error && (
                    <p role="alert" style={{ color: "#EF4444", fontFamily: FONT, fontSize: 14, margin: 0 }}>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: "100%",
                      padding: "15px",
                      background: loading ? BRAND.muted : BRAND.teal,
                      color: "#fff",
                      border: "none",
                      borderRadius: 12,
                      fontSize: 16,
                      fontWeight: 700,
                      fontFamily: FONT,
                      cursor: loading ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) e.currentTarget.style.background = BRAND.tealDark;
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) e.currentTarget.style.background = BRAND.teal;
                    }}
                  >
                    <MdSend size={18} />
                    {loading ? "جاري الإرسال..." : "إرسال الطلب"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}