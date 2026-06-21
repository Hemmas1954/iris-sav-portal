// ===== CLIENT & GARANTIE CARDS =====
import { maskPhone } from "../utils/helpers";

export default function ClientGarantieCards({ result, t }) {
  const isGarantie = result.garantie === "Oui";
  const isFacturable = result.facturable === "OUI";

  return (
    <div className="two-col-grid">
      {/* Client Card */}
      <div className="card client-card">
        <div className="card-section-label">{t.cardClient}</div>
        <div className="info-row">
          <div className="info-icon">👤</div>
          <div>
            <div className="info-small">{t.nom}</div>
            <div className="info-main">{result.client}</div>
          </div>
        </div>
        <div className="info-row">
          <div className="info-icon">📞</div>
          <div>
            <div className="info-small">{t.tel}</div>
            <div className="info-main mono">{maskPhone(result.tel)}</div>
          </div>
        </div>
      </div>

      {/* Garantie Card */}
      <div className="card garantie-card">
        <div className="card-section-label">{t.cardGarantie}</div>
        <div className={`garantie-badge ${isGarantie ? "yes" : "no"}`}>
          {isGarantie ? "✅ " + t.yes : "❌ " + t.no}
        </div>
        <div className="info-small" style={{ marginTop: 10 }}>{t.coverage}</div>
        <div className="info-main small">{result.garantie_detail}</div>
        <div className="divider" />
        <div className="info-small">{t.facturable}</div>
        <div className={`facturable-val ${isFacturable ? "oui" : "non"}`}>
          {isFacturable ? "⚠️ " : "✅ "} {result.facturable}
        </div>
      </div>
    </div>
  );
}
