import { useState } from "react";
import { MOCK_DATA } from "./data/mockData";
import { getEtapeIndex, getStatusColor } from "./utils/helpers";
import { translations } from "./i18n/translations";
import Header from "./components/Header";
import SearchBox from "./components/SearchBox";
import StatusCard from "./components/StatusCard";
import ProgressTimeline from "./components/ProgressTimeline";
import DetailCard from "./components/DetailCard";
import ClientGarantieCards from "./components/ClientGarantieCards";

export default function App() {
  const [lang, setLang] = useState("fr");
  const [numDemande, setNumDemande] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const t = translations[lang];
  const isRTL = lang === "ar";

  async function handleSearch() {
    const val = numDemande.trim().toUpperCase();
    if (!val) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setSearched(false);
    await new Promise((r) => setTimeout(r, 900));
    const found = MOCK_DATA[val];
    setLoading(false);
    setSearched(true);
    if (found) {
      setResult(found);
    } else {
      setError("not_found");
    }
  }

  const etapeIdx = result ? getEtapeIndex(result.etat_demande) : -1;
  const statusColor = result ? getStatusColor(result.etat_demande) : {};

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className={`app-root ${isRTL ? "rtl" : "ltr"}`}>
      <Header lang={lang} setLang={setLang} t={t} />

      <main className="main-content">
        <div className="container">
          <SearchBox
            t={t}
            numDemande={numDemande}
            setNumDemande={setNumDemande}
            onSearch={handleSearch}
            loading={loading}
          />

          {/* Loading */}
          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              <div className="loading-text">{t.loading}</div>
            </div>
          )}

          {/* Not Found */}
          {!loading && searched && error && (
            <div className="card not-found-card">
              <div className="not-found-icon">🔍</div>
              <div className="not-found-title">{t.notFound}</div>
              <div className="not-found-num">N° saisi: {numDemande}</div>
            </div>
          )}

          {/* Results */}
          {!loading && result && (
            <div className="results-stack">
              <StatusCard result={result} statusColor={statusColor} t={t} />
              <ProgressTimeline etapeIdx={etapeIdx} isRTL={isRTL} t={t} />
              <DetailCard result={result} t={t} />
              <ClientGarantieCards result={result} t={t} />
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <span>{t.footer}</span>
      </footer>
    </div>
  );
}
