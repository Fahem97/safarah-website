import { useState, useEffect } from "react";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate, Link } from "react-router-dom";
import { BRAND } from "../constants/brand";
import Logo from "../components/Logo";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [backHover, setBackHover] = useState(false);
  const navigate = useNavigate();

  // إذا كان مسجلاً مسبقاً حوله مباشرة
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/admin", { replace: true });
    });
    return () => unsub();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      if (["auth/user-not-found", "auth/wrong-password", "auth/invalid-credential"].includes(err.code)) {
        setError(" خطأ في البريد الإلكتروني او كلمة المرور");
      } else {
        setError("حدث خطأ أثناء تسجيل الدخول، حاول لاحقاً.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "center",
      minHeight: "100vh", direction: "rtl",
      background: `linear-gradient(135deg, ${BRAND.dark} 0%, #1c3040 100%)`,
      fontFamily: "'Tajawal', sans-serif",
    }}>
      {/* بطاقة الدخول */}
      <div style={{
        background: BRAND.white, padding: "40px 36px",
        borderRadius: 20, width: "100%", maxWidth: 420,
        boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
        margin: "0 16px",
      }}>
        {/* اللوجو */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 28 }}>
          <Logo size={52} />
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: BRAND.dark, fontSize: 22, margin: "12px 0 4px", fontWeight: 700 }}>
            بوابة الإدارة
          </h2>
          <p style={{ color: BRAND.muted, fontSize: 13, margin: 0 }}>سَفَرَة — لوحة التحكم</p>
        </div>

        {/* خطأ */}
        {error && (
          <div style={{
            background: "#fef2f2", color: "#dc2626", padding: "12px 16px",
            borderRadius: 10, fontSize: 14, marginBottom: 20,
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {[
            { key: "email", label: "البريد الإلكتروني", type: "email", placeholder: "admin@safarah.com" },
            { key: "password", label: "كلمة المرور", type: "password", placeholder: "••••••••" },
          ].map((field) => (
            <div key={field.key}>
              <label style={{ display: "block", fontSize: 13, color: BRAND.dark, fontWeight: 600, marginBottom: 6 }}>
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                required
                value={field.key === "email" ? email : password}
                onChange={(e) => field.key === "email" ? setEmail(e.target.value) : setPassword(e.target.value)}
                onFocus={() => setFocused(field.key)}
                onBlur={() => setFocused(null)}
                style={{
                  width: "100%", padding: "13px 14px", borderRadius: 10,
                  border: `1.5px solid ${focused === field.key ? BRAND.teal : "#E5E7EB"}`,
                  fontSize: 15, outline: "none", boxSizing: "border-box",
                  fontFamily: "'Tajawal', sans-serif", transition: "border-color 0.2s",
                  background: focused === field.key ? `${BRAND.teal}06` : "#fff",
                  textAlign: "right",
                }}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? BRAND.muted : BRAND.teal,
              color: "#fff", padding: "14px", borderRadius: 10,
              border: "none", fontSize: 16, fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'Tajawal', sans-serif", transition: "background 0.2s",
              marginTop: 4,
            }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = BRAND.tealDark; }}
            onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = BRAND.teal; }}
          >
            {loading ? "جاري التحقق..." : "دخول"}
          </button>
        </form>

        {/* رابط العودة للموقع الرئيسي */}
        <div style={{ textAlign: "center", marginTop: 22 }}>
          <Link
            to="/"
            onMouseEnter={() => setBackHover(true)}
            onMouseLeave={() => setBackHover(false)}
            style={{
              color: backHover ? BRAND.teal : BRAND.muted,
              fontSize: 14,
              fontWeight: 600,
              textDecoration: backHover ? "underline" : "none",
              fontFamily: "'Tajawal', sans-serif",
              transition: "color 0.2s",
            }}
          >
            العودة للموقع الرئيسي ←
          </Link>
        </div>
      </div>
    </div>
  );
}