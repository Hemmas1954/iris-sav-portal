// ===== HEADER COMPONENT =====
export default function Header({ lang, setLang, t }) {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="header-logo">
          <span>IRIS</span>
        </div>
        <div className="header-text">
          <div className="header-title">{t.title}</div>
          <div className="header-subtitle">{t.subtitle}</div>
        </div>
      </div>
      <button
        className="lang-btn"
        onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
        aria-label="Switch language"
      >
        {lang === "fr" ? "العربية" : "Français"}
      </button>
    </header>
  );
}
