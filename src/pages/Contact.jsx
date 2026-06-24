import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { MdPhone, MdEmail, MdLocationOn, MdSend } from "react-icons/md";
import { BRAND } from "../constants/brand";

const CONTACT_INFO = [
  { Icon: FaWhatsapp, label: "واتساب", value: "9966551810976", href: "https://wa.me/966551810976" },
  { Icon: MdPhone, label: "هاتف", value: "966551810976", href: "tel:966551810976" },
  { Icon: MdEmail, label: "بريد إلكتروني", value: "info@safarah.com", href: "mailto:info@safarah.com" },
  { Icon: MdLocationOn, label: "العنوان", value: "الدمام المملكة العربية السعودية", href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", destination: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: connect to backend or WhatsApp API
    setSent(true);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: BRAND.offWhite,
        paddingTop: 100,
        direction: "rtl",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              color: BRAND.dark,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              margin: "0 0 12px",
            }}
          >
            تواصل معنا
          </h1>
          <p
            style={{
              color: BRAND.muted,
              fontFamily: "'Tajawal', sans-serif",
              fontSize: 16,
            }}
          >
            فريقنا جاهز لمساعدتك في تصميم رحلة أحلامك
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: 40,
            alignItems: "start",
          }}
        >
          {/* Contact Info */}
          <div>
            {CONTACT_INFO.map(({ Icon, label, value, href }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 20px",
                  background: BRAND.white,
                  borderRadius: 12,
                  marginBottom: 12,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: BRAND.tealLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} color={BRAND.teal} />
                </div>
                <div>
                  <div
                    style={{
                      color: BRAND.muted,
                      fontSize: 12,
                      fontFamily: "'Tajawal', sans-serif",
                      marginBottom: 2,
                    }}
                  >
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      style={{
                        color: BRAND.dark,
                        fontFamily: "'Tajawal', sans-serif",
                        fontSize: 14,
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      {value}
                    </a>
                  ) : (
                    <span
                      style={{
                        color: BRAND.dark,
                        fontFamily: "'Tajawal', sans-serif",
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      {value}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div
            style={{
              background: BRAND.white,
              borderRadius: 16,
              padding: "32px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 , color: BRAND.teal }}>✅</div>
                <h3
                  style={{
                    fontFamily: "'Tajawal', sans-serif",
                    color: BRAND.dark,
                    fontSize: 20,
                    fontWeight: 700,
                    margin: "0 0 8px",
                  }}
                >
                  تم إرسال طلبك!
                </h3>
                <p
                  style={{
                    color: BRAND.muted,
                    fontFamily: "'Tajawal', sans-serif",
                    fontSize: 15,
                  }}
                >
                  سيتواصل معك فريقنا خلال 24 ساعة
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3
                  style={{
                    fontFamily: "'Tajawal', sans-serif",
                    color: BRAND.dark,
                    fontSize: 18,
                    fontWeight: 700,
                    margin: "0 0 24px",
                  }}
                >
                  أرسل استفساراتك
                </h3>

                {[
                  { name: "name", label: "الاسم الكامل", type: "text", placeholder: "محمد العمري" },
                  { name: "phone", label: "رقم الجوال", type: "tel", placeholder: "05XXXXXXXX" },
                  { name: "destination", label: "الوجهة المطلوبة", type: "text", placeholder: "مثال: تايلاند" },
                ].map((field) => (
                  <div key={field.name} style={{ marginBottom: 16 }}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "'Tajawal', sans-serif",
                        fontSize: 14,
                        color: BRAND.dark,
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        borderRadius: 8,
                        border: "1.5px solid #E5E7EB",
                        fontFamily: "'Tajawal', sans-serif",
                        fontSize: 14,
                        outline: "none",
                        boxSizing: "border-box",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = BRAND.teal)}
                      onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'Tajawal', sans-serif",
                      fontSize: 14,
                      color: BRAND.dark,
                      fontWeight: 600,
                      marginBottom: 6,
                    }}
                  >
                    رسالتك
                  </label>
                  <textarea
                    name="message"
                    placeholder="اكتب تفاصيل رحلتك..."
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: 8,
                      border: "1.5px solid #E5E7EB",
                      fontFamily: "'Tajawal', sans-serif",
                      fontSize: 14,
                      outline: "none",
                      resize: "vertical",
                      boxSizing: "border-box",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = BRAND.teal)}
                    onBlur={(e) => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    background: BRAND.teal,
                    color: BRAND.white,
                    padding: "13px",
                    borderRadius: 10,
                    border: "none",
                    fontFamily: "'Tajawal', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = BRAND.tealDark)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = BRAND.teal)
                  }
                >
                  <MdSend size={18} />
                  إرسال الطلب
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}