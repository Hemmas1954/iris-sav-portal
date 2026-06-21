// ===== DETAIL CARD COMPONENT =====
import { formatDate } from "../utils/helpers";

export default function DetailCard({ result, t }) {
  const rows = [
    { label: t.produit, value: result.produit, full: true },
    { label: t.numSerie, value: result.num_serie },
    {
      label: t.symptome,
      value: result.symptome + (result.sous_symptome ? ` / ${result.sous_symptome}` : ""),
    },
    { label: t.typeIntervention, value: result.type_intervention },
    { label: t.technicien, value: result.technicien || "—" },
    { label: t.article, value: result.article_consomme || "—" },
    { label: t.dateReception, value: formatDate(result.date_reception) },
    { label: t.dateReparation, value: formatDate(result.date_reparation) },
    { label: t.dateLivraison, value: formatDate(result.date_sortie) },
  ];

  return (
    <div className="card detail-card">
      <div className="card-section-label">{t.cardDetail}</div>
      <div className="detail-grid">
        {rows.map(({ label, value, full }) => (
          <div key={label} className={`detail-item ${full ? "full" : ""}`}>
            <div className="detail-label">{label}</div>
            <div className="detail-value">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
