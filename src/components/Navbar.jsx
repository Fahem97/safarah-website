import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom"; 
import { FaWhatsapp, FaBars, FaTimes } from "react-icons/fa"; 
import Logo from "./Logo";
import { BRAND } from "../constants/brand";

const NAV_LINKS = [
  { label: "الرئيسية", href: "/" },
  { label: "الوجهات", href: "/destinations" }, 
  { label: "من نحن", href: "/about" },
  { label: "التأشيرات", href: "/visa-offers" }, 
  { label: "تواصل معنا", href: "/contact" },
];

export default function Navbar() {
  const [hovered, setHovered] = useState(null);
  const [isOpen, setIsOpen] = useState(false); 
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: BRAND.dark, 
          padding: isMobile ? "0 1rem" : "0 2rem",
          borderBottom: `1px solid rgba(26, 175, 190, 0.1)`,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 70,
            position: "relative",
          }}
        >
          <NavLink
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              textDecoration: "none",
            }}
          >
            <Logo size={isMobile ? 28 : 36} />
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                color: BRAND.white,
                fontSize: isMobile ? 16 : 20,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              SAFARAH
            </span>
          </NavLink>

          {!isMobile && (
            <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
              <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    end={link.href === "/"} 
                    style={({ isActive }) => ({
                      color: isActive || hovered === link.label ? BRAND.gold : BRAND.white,
                      fontSize: 14,
                      fontFamily: "'Tajawal', sans-serif",
                      textDecoration: "none",
                      transition: "all 0.25s ease",
                      fontWeight: isActive ? "700" : "400",
                      paddingBottom: "4px",
                      borderBottom: isActive ? `2px solid ${BRAND.gold}` : "2px solid transparent",
                    })}
                    onMouseEnter={() => setHovered(link.label)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: BRAND.gold,
                  color: BRAND.white,
                  padding: "8px 20px",
                  borderRadius: 24,
                  fontSize: 13,
                  fontFamily: "'Tajawal', sans-serif",
                  textDecoration: "none",
                  fontWeight: 700,
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = BRAND.goldDark || "#b38f00")} 
                onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.gold)}
              >
                <FaWhatsapp size={16} />
                احجز الآن
              </a>
            </div>
          )}

          {isMobile && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: "transparent",
                border: "none",
                color: BRAND.white,
                fontSize: 22,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                padding: 0,
                marginLeft: 0,
                marginRight: "auto", 
              }}
            >
              <FaBars />
            </button>
          )}
        </div>
      </nav>

      {isMobile && (
        <>
          <div 
            onClick={() => setIsOpen(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 99,
              display: isOpen ? "block" : "none",
            }}
          />

          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0, 
              bottom: 0,
              width: "280px", 
              background: BRAND.dark,
              zIndex: 101,
              transform: isOpen ? "translateX(0)" : "translateX(-100%)", 
              transition: "transform 0.3s ease-in-out",
              display: "flex",
              flexDirection: "column",
              padding: "20px",
              boxShadow: isOpen ? "4px 0 20px rgba(0,0,0,0.3)" : "none",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 15 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Logo size={28} />
                <span style={{ fontFamily: "'Playfair Display', serif", color: BRAND.white, fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>
                  SAFARAH
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: BRAND.white,
                  fontSize: 22,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <FaTimes />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 24, flexGrow: 1 }}>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.href}
                  end={link.href === "/"} 
                  onClick={() => setIsOpen(false)} 
                  style={({ isActive }) => ({
                    color: isActive || hovered === link.label ? BRAND.gold : BRAND.white,
                    fontSize: 16, 
                    fontFamily: "'Tajawal', sans-serif",
                    textDecoration: "none",
                    fontWeight: isActive ? "700" : "400",
                    paddingBottom: "6px",
                    borderBottom: isActive ? `2px solid ${BRAND.gold}` : "2px solid transparent",
                    display: "inline-block",
                    textAlign: "left",
                    width: "fit-content"
                  })}
                  onMouseEnter={() => setHovered(link.label)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            <a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                background: BRAND.gold,
                color: BRAND.white,
                padding: "12px 24px",
                borderRadius: 24,
                fontSize: 14,
                fontFamily: "'Tajawal', sans-serif",
                textDecoration: "none",
                fontWeight: 700,
                width: "100%",
                boxSizing: "border-box"
              }}
            >
              <FaWhatsapp size={18} />
              احجز الآن
            </a>
          </div>
        </>
      )}
    </>
  );
}