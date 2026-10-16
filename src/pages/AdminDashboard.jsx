import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebase/config";
import { collection, addDoc, getDocs, deleteDoc, updateDoc, doc } from "firebase/firestore";
import { MdEdit, MdDelete, MdAdd, MdClose, MdCheck, MdMail, MdPhone, MdPlace, MdLogout } from "react-icons/md";

// المسار الذي يرجع له المستخدم بعد تسجيل الخروج ("/" = الصفحة الرئيسية).
// لو تبغاه يرجع لصفحة الدخول بدلها، غيّره إلى "/admin/login".
const AFTER_LOGOUT_PATH = "/";

const FIELDS = {
  destinations: [
    { key: "title", label: "اسم الوجهة", placeholder: "مثال: جزر المالديف", required: true },
    { key: "tag", label: "تصنيف الوجهة", placeholder: "", select: true, options: ["الأكثر طلباً", "عرض محدود", "جديد", "فاخر", "مميز"] },
    { key: "price", label: "السعر", placeholder: "مثال: 4500 ريال", required: true },
    { key: "duration", label: "مدة البرنامج", placeholder: "مثال: 8 أيام - اختياري" },
    { key: "image", label: "رابط الصورة (URL)", placeholder: "https://...", required: true },
    { key: "desc", label: "الوصف - اختياري", placeholder: "وصف تفصيلي للرحلة...", textarea: true },
    { key: "includes", label: "يشتمل البرنامج على (كل سطر = نقطة)", placeholder: "حجوزات فنادق 5 نجوم\nجولات سياحية يومية\nاستقبال وتوديع من المطار", textarea: true },
  ],
  visas: [
    { key: "country", label: "الدولة", placeholder: "مثال: تأشيرة الشنغن", required: true },
    { key: "price", label: "رسوم التأشيرة (ريال)", placeholder: "مثال: 500", required: true, type: "number" },
    { key: "requirements", label: "المتطلبات", placeholder: "مثال: جواز سفر ساري...", required: true, textarea: true },
  ],
  ads: [
    { key: "title", label: "عنوان العرض", placeholder: "مثال: عروض الصيف!", required: true },
    { key: "discount", label: "نسبة الخصم أو الميزة", placeholder: "مثال: خصم 25%", required: true },
    { key: "desc", label: "تفاصيل الإعلان", placeholder: "تفاصيل مختصرة...", required: true, textarea: true },
  ],
};

const EMPTY = {
  destinations: { title: "", price: "", desc: "", image: "", duration: "", includes: "", tag: "", location: "" },
  visas: { country: "", price: "", requirements: "" },
  ads: { title: "", discount: "", desc: "" },
};

const TAB_LABELS = {
  destinations: "الوجهات السياحية",
  visas: "التأشيرات",
  ads: "العروض والإعلانات",
  messages: "الاستفسارات",
};

function ItemForm({ type, initialData, onSubmit, onCancel, loading }) {
  const [data, setData] = useState(() => initialData || EMPTY[type]);
  const isEdit = Boolean(initialData?.id);

  function handleChange(key, value) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(data);
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {FIELDS[type].map((field) => (
        <div key={field.key}>
          <label style={styles.label} htmlFor={`${type}-${field.key}`}>
            {field.label}
          </label>
          {field.select ? (
            <select
              id={`${type}-${field.key}`}
              style={{ ...styles.input, cursor: "pointer" }}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
            >
              <option value="">-- اختر التصنيف --</option>
              {field.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : field.textarea ? (
            <textarea
              id={`${type}-${field.key}`}
              placeholder={field.placeholder}
              required={field.required}
              style={styles.textarea}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
            />
          ) : (
            <input
              id={`${type}-${field.key}`}
              type={field.type || "text"}
              placeholder={field.placeholder}
              required={field.required}
              style={styles.input}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
            />
          )}
        </div>
      ))}

      <div style={{ display: "flex", gap: 12 }}>
        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "جاري الحفظ..." : isEdit ? "حفظ التعديلات" : "إضافة"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} style={styles.cancelBtn} disabled={loading}>
            إلغاء
          </button>
        )}
      </div>
    </form>
  );
}

// يضيف "ريال" فقط إن لم تكن موجودة في السعر المخزَّن
const withCurrency = (p) => (String(p).includes("ريال") ? String(p) : `${p} ريال`);

function ItemCard({ item, type, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const title = item.title || item.country || item.name || "بدون عنوان";
  const subtitle =
    type === "destinations"
      ? [item.location, item.duration, item.price ? withCurrency(item.price) : ""].filter(Boolean).join(" · ")
      : type === "visas"
      ? item.price
        ? `${item.price} ريال`
        : ""
      : item.discount || "";

  async function confirmAndDelete() {
    setDeleting(true);
    try {
      await onDelete(item.id);
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  return (
    <div style={styles.itemCard}>
      {item.image && (
        <img
          src={item.image}
          alt={title}
          style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: "8px 8px 0 0" }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 15, color: "#1e293b", marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 12 }}>{subtitle}</div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => onEdit(item)} style={styles.editBtn}>
            <MdEdit size={15} /> تعديل
          </button>

          {!confirmDelete ? (
            <button onClick={() => setConfirmDelete(true)} style={styles.deleteBtn}>
              <MdDelete size={15} /> حذف
            </button>
          ) : (
            <div style={{ display: "flex", gap: 6 }}>
              <button
                onClick={confirmAndDelete}
                disabled={deleting}
                style={{ ...styles.deleteBtn, background: "#ef4444", color: "#fff", border: "none" }}
              >
                <MdCheck size={15} /> {deleting ? "جاري الحذف..." : "تأكيد"}
              </button>
              <button onClick={() => setConfirmDelete(false)} disabled={deleting} style={styles.editBtn}>
                <MdClose size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageCard({ msg, onDelete }) {
  const formattedDate = msg.createdAt?.seconds
    ? new Date(msg.createdAt.seconds * 1000).toLocaleDateString("ar-SA", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const whatsappHref = msg.phone
    ? `https://wa.me/${msg.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
        `مرحباً ${msg.name || ""}، شكراً على تواصلك مع سَفَرة!`
      )}`
    : null;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: "20px 24px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 16,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", gap: 20, marginBottom: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MdMail size={16} color="#F5A94A" />
            <span style={{ fontWeight: 700, fontSize: 15, color: "#1e293b" }}>{msg.name}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MdPhone size={16} color="#F5A94A" />
            <span style={{ fontSize: 14, color: "#475569" }}>{msg.phone}</span>
          </div>
          {msg.destination && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <MdPlace size={16} color="#D9862B" />
              <span style={{ fontSize: 14, color: "#D9862B", fontWeight: 600 }}>{msg.destination}</span>
            </div>
          )}
        </div>
        <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 8px", lineHeight: 1.7 }}>{msg.message}</p>
        <span style={{ fontSize: 12, color: "#94a3b8" }}>{formattedDate}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#25D366",
              color: "#fff",
              padding: "8px 14px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: 4,
              whiteSpace: "nowrap",
            }}
          >
            رد واتساب
          </a>
        )}
        <button
          onClick={() => onDelete(msg.id)}
          style={{
            background: "#fef2f2",
            color: "#dc2626",
            border: "1px solid #fecaca",
            padding: "8px 14px",
            borderRadius: 8,
            fontSize: 13,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          حذف
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("destinations");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutHover, setLogoutHover] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [editItem, setEditItem] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const showMsg = useCallback((text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  }, []);

  const fetchItems = useCallback(async () => {
    setFetching(true);
    try {
      const snapshot = await getDocs(collection(db, activeTab));
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setItems(data);
    } catch (err) {
      showMsg("خطأ في جلب البيانات: " + err.message, "error");
    } finally {
      setFetching(false);
    }
  }, [activeTab, showMsg]);

  useEffect(() => {
    fetchItems();
    setEditItem(null);
    setShowAddForm(false);
    setMessage({ text: "", type: "" });
  }, [activeTab, fetchItems]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await signOut(auth);
      navigate(AFTER_LOGOUT_PATH, { replace: true });
    } catch (err) {
      showMsg("خطأ في تسجيل الخروج: " + err.message, "error");
      setLoggingOut(false);
    }
  }

  async function handleAdd(data) {
    setLoading(true);
    try {
      const cleaned = {};
      Object.keys(data).forEach((k) => (cleaned[k] = data[k] ?? ""));
      await addDoc(collection(db, activeTab), { ...cleaned, createdAt: new Date() });
      showMsg("تمت الإضافة بنجاح!");
      setShowAddForm(false);
      await fetchItems();
    } catch (err) {
      showMsg("خطأ: " + err.message, "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit(data) {
    if (!editItem) return;
    setLoading(true);
    try {
      const cleaned = {};
      Object.keys(data).forEach((k) => {
        if (k !== "id") cleaned[k] = data[k] ?? "";
      });
      await updateDoc(doc(db, activeTab, editItem.id), cleaned);
      showMsg("تم التعديل بنجاح!");
      setEditItem(null);
      await fetchItems();
    } catch (err) {
      showMsg("خطأ: " + err.message, "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteDoc(doc(db, activeTab, id));
      showMsg("تم الحذف بنجاح!");
      setEditItem((prev) => (prev?.id === id ? null : prev));
      await fetchItems();
    } catch (err) {
      showMsg("خطأ: " + err.message, "error");
      throw err;
    }
  }

  function startEdit(item) {
    setEditItem(item);
    setShowAddForm(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleAddForm() {
    setShowAddForm((prev) => !prev);
    setEditItem(null);
  }

  const sortedMessages = useMemo(
    () => [...items].sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)),
    [items]
  );

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>لوحة تحكم سَفَرَة</h2>
        {Object.entries(TAB_LABELS).map(([key, label]) => (
          <button
            key={key}
            style={{ ...styles.tabBtn, backgroundColor: activeTab === key ? "#F5A94A" : "transparent" }}
            onClick={() => setActiveTab(key)}
          >
            {label}
          </button>
        ))}

        {/* يدفع زر الخروج لأسفل الشريط الجانبي */}
        <div style={{ flex: 1 }} />
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          onMouseEnter={() => setLogoutHover(true)}
          onMouseLeave={() => setLogoutHover(false)}
          style={{
            ...styles.logoutBtn,
            ...(logoutHover && !loggingOut ? styles.logoutBtnHover : {}),
            opacity: loggingOut ? 0.6 : 1,
            cursor: loggingOut ? "not-allowed" : "pointer",
          }}
        >
          <MdLogout size={18} /> {loggingOut ? "جاري الخروج..." : "تسجيل الخروج"}
        </button>
      </div>

      <div style={styles.mainContent}>
        {message.text && (
          <div
            style={{
              ...styles.alert,
              backgroundColor: message.type === "error" ? "#fee2e2" : "#d1fae5",
              color: message.type === "error" ? "#991b1b" : "#065f46",
            }}
          >
            {message.text}
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ color: "#1e293b", fontSize: 22, margin: 0 }}>
            {TAB_LABELS[activeTab]}
            <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 400, marginRight: 8 }}>
              ({items.length} عنصر)
            </span>
          </h2>
          {activeTab !== "messages" && (
            <button onClick={toggleAddForm} style={styles.addBtn}>
              <MdAdd size={18} />
              {showAddForm ? "إغلاق النموذج" : "إضافة جديد"}
            </button>
          )}
        </div>

        {showAddForm && !editItem && (
          <div style={{ ...styles.card, marginBottom: 24 }}>
            <h3 style={styles.cardTitle}>إضافة {TAB_LABELS[activeTab]}</h3>
            <ItemForm type={activeTab} onSubmit={handleAdd} onCancel={() => setShowAddForm(false)} loading={loading} />
          </div>
        )}

        {editItem && (
          <div style={{ ...styles.card, marginBottom: 24 }}>
            <h3 style={styles.cardTitle}>تعديل العنصر</h3>
            <ItemForm
              key={editItem.id}
              type={activeTab}
              initialData={editItem}
              onSubmit={handleEdit}
              onCancel={() => setEditItem(null)}
              loading={loading}
            />
          </div>
        )}

        {activeTab === "messages" && !fetching && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {sortedMessages.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60, color: "#94a3b8" }}>لا توجد استفسارات بعد</div>
            ) : (
              sortedMessages.map((msg) => <MessageCard key={msg.id} msg={msg} onDelete={handleDelete} />)
            )}
          </div>
        )}

        {activeTab !== "messages" && fetching && (
          <div style={{ textAlign: "center", padding: 60, color: "#94a3b8" }}>جاري التحميل...</div>
        )}
        {activeTab !== "messages" && !fetching && items.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "#94a3b8" }}>
            لا توجد عناصر بعد — اضغط "إضافة جديد" للبدء
          </div>
        )}
        {activeTab !== "messages" && !fetching && items.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {items.map((item) => (
              <ItemCard key={item.id} item={item} type={activeTab} onEdit={startEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", minHeight: "100vh", backgroundColor: "#f1f5f9", fontFamily: "'Tajawal', sans-serif", direction: "rtl" },
  sidebar: { width: "260px", backgroundColor: "#1A1A1A", padding: "25px", display: "flex", flexDirection: "column", gap: "10px", color: "#fff", flexShrink: 0 },
  logo: { fontSize: "20px", textAlign: "center", marginBottom: "24px", borderBottom: "1px solid #334155", paddingBottom: "15px", color: "#fff" },
  tabBtn: { padding: "13px 16px", border: "none", color: "#fff", borderRadius: "8px", textAlign: "right", fontSize: "14px", cursor: "pointer", transition: "0.2s" },
  logoutBtn: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "13px 16px", border: "1px solid #ef4444", background: "transparent", color: "#fca5a5", borderRadius: "8px", fontSize: "14px", cursor: "pointer", transition: "0.2s" },
  logoutBtnHover: { background: "#ef4444", color: "#fff", borderColor: "#ef4444" },
  mainContent: { flex: 1, padding: "32px" },
  card: { backgroundColor: "#fff", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTitle: { margin: "0 0 16px", color: "#1e293b", fontSize: 17 },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  label: { display: "block", fontSize: 13, color: "#475569", marginBottom: 5, fontWeight: 600 },
  input: { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "15px", outline: "none", minHeight: "110px", resize: "vertical", boxSizing: "border-box" },
  submitBtn: { backgroundColor: "#F5A94A", color: "#fff", padding: "12px 28px", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "bold", cursor: "pointer" },
  cancelBtn: { backgroundColor: "#f1f5f9", color: "#475569", padding: "12px 20px", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "15px", cursor: "pointer" },
  addBtn: { display: "flex", alignItems: "center", gap: 6, background: "#F5A94A", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 700, cursor: "pointer" },
  alert: { padding: "14px 18px", borderRadius: "8px", marginBottom: "20px", fontWeight: "600" },
  itemCard: { backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" },
  editBtn: { display: "flex", alignItems: "center", gap: 4, background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe", padding: "6px 12px", borderRadius: "6px", fontSize: 13, cursor: "pointer" },
  deleteBtn: { display: "flex", alignItems: "center", gap: 4, background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca", padding: "6px 12px", borderRadius: "6px", fontSize: 13, cursor: "pointer" },
};