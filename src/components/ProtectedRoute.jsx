import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { Navigate } from "react-router-dom";
import { BRAND } from "../constants/brand";

// loading = يتحقق | allowed = أدمن | denied = غير مسجل أو ليس أدمن
export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setStatus("denied");
        return;
      }
      try {
        // تسجيل الدخول وحده لا يكفي. قواعد Firestore تسمح بقراءة "messages" للأدمن فقط،
        // فإن نجحت القراءة فالمستخدم أدمن، وإن رُفضت فليس أدمن.
        await getDocs(query(collection(db, "messages"), limit(1)));
        setStatus("allowed");
      } catch {
        await signOut(auth);
        setStatus("denied");
      }
    });
    return () => unsub();
  }, []);

  if (status === "loading") {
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

  if (status === "denied") return <Navigate to="/admin/login" replace />;

  return children;
}