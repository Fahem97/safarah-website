import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { Navigate } from "react-router-dom";
import { BRAND } from "../constants/brand";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // لسه يتحقق
  if (user === undefined) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: BRAND.offWhite }}>
        <div style={{
          width: 40, height: 40,
          border: `3px solid ${BRAND.tealLight}`,
          borderTop: `3px solid ${BRAND.teal}`,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // مو مسجل — حوله لصفحة الدخول
  if (!user) return <Navigate to="/admin/login" replace />;

  // مسجل — اعرض الصفحة
  return children;
}