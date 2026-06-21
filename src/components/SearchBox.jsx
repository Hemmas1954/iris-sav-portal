// ===== SEARCH BOX COMPONENT =====
export default function SearchBox({ t, numDemande, setNumDemande, onSearch, loading }) {
  return (
    <div className="card search-card">
      <div className="search-label-row">
        <label className="search-label" htmlFor="demande-input">
          {t.numDemande}
        </label>
        <span className="search-hint">{t.searchHint}</span>
      </div>
      <div className="search-row">
        <input
          id="demande-input"
          className="search-input"
          value={numDemande}
          onChange={(e) => setNumDemande(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder={t.placeholder}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          className={`search-btn ${loading ? "loading" : ""}`}
          onClick={onSearch}
          disabled={loading || !numDemande.trim()}
          id="search-button"
        >
          {loading ? (
            <span className="btn-spinner" />
          ) : (
            <span>{t.btn}</span>
          )}
        </button>
      </div>
      <div className="demo-hint">
        <span className="demo-icon">💡</span> {t.tryDemo}
      </div>
    </div>
  );
}
